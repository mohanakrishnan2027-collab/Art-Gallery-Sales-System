package com.atelier.controller;

import com.atelier.bst.ArtworkBST;
import com.atelier.dao.ArtworkDao;
import com.atelier.model.Artwork;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;
import jakarta.annotation.PostConstruct;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins={"http://localhost:5173","http://127.0.0.1:5173"})
public class ApiController {
    private final ArtworkDao dao;
    private final JdbcTemplate jdbc;
    private final ArtworkBST bst=new ArtworkBST();
    private final BCryptPasswordEncoder passwordEncoder=new BCryptPasswordEncoder();

    public ApiController(ArtworkDao dao,JdbcTemplate jdbc){this.dao=dao;this.jdbc=jdbc;}

    @PostConstruct
    public void loadBst(){for(Artwork a:dao.findAll())bst.insert(a);}

    @GetMapping("/artworks")
    public List<Artwork> artworks(){return dao.findAll();}

    @GetMapping("/admin/artworks")
    public List<Artwork> adminArtworks(){return dao.findAllAdmin();}

    @GetMapping("/artworks/{id}")
    public ResponseEntity<Artwork> artwork(@PathVariable int id){
        Artwork result=dao.findById(id);
        return result==null?ResponseEntity.notFound().build():ResponseEntity.ok(result);
    }

    @PostMapping("/artworks")
    public ResponseEntity<?> create(@RequestBody Artwork artwork){
        if(artwork.getId()<=0||artwork.getTitle()==null||artwork.getTitle().isBlank())return ResponseEntity.badRequest().body(Map.of("error","Valid artwork ID and title are required"));
        if(dao.findById(artwork.getId())!=null)return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error","Artwork ID already exists"));
        dao.insert(artwork);bst.insert(artwork);
        return ResponseEntity.status(HttpStatus.CREATED).body(artwork);
    }

    @PutMapping("/artworks/{id}")
    public ResponseEntity<?> update(@PathVariable int id,@RequestBody Artwork artwork){
        if(dao.findById(id)==null)return ResponseEntity.notFound().build();
        artwork.setId(id);dao.update(artwork);bst.insert(artwork);
        return ResponseEntity.ok(artwork);
    }

    @DeleteMapping("/artworks/{id}")
    public ResponseEntity<?> delete(@PathVariable int id){
        if(dao.findById(id)==null)return ResponseEntity.notFound().build();
        dao.delete(id);bst.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody Map<String,String> body){
        if("admin".equals(body.get("username"))&&"admin123".equals(body.get("password")))
            return ResponseEntity.ok(Map.of("authenticated",true,"name","Gallery Administrator"));
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("authenticated",false));
    }

    @GetMapping("/dashboard")
    public Map<String,Object> dashboard(){
        return Map.of("artworks",dao.count(),"artists",dao.artistCount(),"exhibitions",dao.exhibitionCount(),
            "available",dao.countByStatus("Available"),"reserved",dao.countByStatus("Reserved"),
            "sold",dao.countByStatus("Sold"),"revenue",dao.revenue());
    }

    @GetMapping("/bst/search/{id}")
    public ArtworkBST.SearchResult search(@PathVariable int id){return bst.search(id);}

    @GetMapping("/bst/traversal/{type}")
    public List<Integer> traversal(@PathVariable String type){
        return switch(type.toLowerCase()){
            case "preorder" -> bst.preorder();
            case "postorder" -> bst.postorder();
            default -> bst.inorder();
        };
    }

    @PostMapping("/bst/insert")
    public ResponseEntity<?> bstInsert(@RequestBody Artwork artwork){bst.insert(artwork);return ResponseEntity.ok(artwork);}

    @DeleteMapping("/bst/delete/{id}")
    public ResponseEntity<?> bstDelete(@PathVariable int id){bst.delete(id);return ResponseEntity.noContent().build();}

    @PostMapping("/sales")
    public ResponseEntity<?> sell(@RequestBody Map<String,Object> body){
        int artworkId=Integer.parseInt(body.get("artworkId").toString());
        Artwork artwork=dao.findById(artworkId);
        if(artwork==null)return ResponseEntity.notFound().build();
        if(!"Available".equalsIgnoreCase(artwork.getStatus()))return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error","Artwork is not available"));
        String name=body.getOrDefault("buyerName","").toString();
        String email=body.getOrDefault("buyerEmail","").toString();
        double price=Double.parseDouble(body.getOrDefault("salePrice",artwork.getPrice()).toString());
        jdbc.update("INSERT INTO sales(sale_code,artwork_id,buyer_name,buyer_email,sale_price,sale_date) VALUES(?,?,?,?,?,CURRENT_DATE)",
            "SALE-"+System.currentTimeMillis(),artworkId,name,email,price);
        artwork.setStatus("Sold");dao.update(artwork);bst.insert(artwork);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("artworkId",artworkId,"status","Sold","salePrice",price));
    }

    @GetMapping("/artists")
    public List<Map<String,Object>> artists(){
        return jdbc.query("SELECT id,name,profile_image,biography,specialization,email,location,years_experience FROM artist WHERE COALESCE(profile_status,'Approved')='Approved' ORDER BY id",
            (rs,n)->Map.ofEntries(Map.entry("id",rs.getInt("id")),Map.entry("name",rs.getString("name")),
                Map.entry("profileImage",rs.getString("profile_image")),Map.entry("biography",rs.getString("biography")),
                Map.entry("specialization",rs.getString("specialization")),Map.entry("email",rs.getString("email")),
                Map.entry("location",rs.getString("location")),Map.entry("yearsExperience",rs.getObject("years_experience")==null?0:rs.getInt("years_experience"))));
    }

    @GetMapping("/artists/{id}")
    public ResponseEntity<Map<String,Object>> artist(@PathVariable int id){
        List<Map<String,Object>> rows=jdbc.query("SELECT id,name,profile_image,biography,specialization,email,location,years_experience FROM artist WHERE id=?",
            (rs,n)->Map.ofEntries(Map.entry("id",rs.getInt("id")),Map.entry("name",rs.getString("name")),
                Map.entry("profileImage",rs.getString("profile_image")),Map.entry("biography",rs.getString("biography")),
                Map.entry("specialization",rs.getString("specialization")),Map.entry("email",rs.getString("email")),
                Map.entry("location",rs.getString("location")),Map.entry("yearsExperience",rs.getObject("years_experience")==null?0:rs.getInt("years_experience"))),id);
        return rows.isEmpty()?ResponseEntity.notFound().build():ResponseEntity.ok(rows.get(0));
    }

    @PostMapping("/artist/register")
    public ResponseEntity<?> registerArtist(@RequestBody Map<String,Object> body){
        String email=body.getOrDefault("email","").toString().trim();
        if(!email.contains("@"))return ResponseEntity.badRequest().body(Map.of("error","A valid email address is required"));
        Integer count=jdbc.queryForObject("SELECT COUNT(*) FROM artist_accounts WHERE email=?",Integer.class,email);
        if(count!=null&&count>0)return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error","Email is already registered"));
        String name=body.getOrDefault("name","").toString().trim();
        if(name.isEmpty())return ResponseEntity.badRequest().body(Map.of("error","Full name is required"));
        String password=body.getOrDefault("password","").toString();
        if(password.length()<6)return ResponseEntity.badRequest().body(Map.of("error","Password must contain at least 6 characters"));
        Integer artistId=jdbc.queryForObject("SELECT COALESCE(MAX(id),0)+1 FROM artist",Integer.class);
        jdbc.update("INSERT INTO artist(id,name,profile_image,biography,specialization,email,location,years_experience,profile_status) VALUES(?,?,?,?,?,?,?,?,?)",
            artistId,name,body.getOrDefault("profileImage",""),body.getOrDefault("biography",""),body.getOrDefault("specialization",""),email,
            body.getOrDefault("location",""),Integer.parseInt(body.getOrDefault("yearsExperience","0").toString()),"Pending");
        jdbc.update("INSERT INTO artist_accounts(artist_id,email,password_hash,phone,account_status) VALUES(?,?,?,?,?)",
            artistId,email,passwordEncoder.encode(password),body.getOrDefault("phone",""),"Pending");
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("artistId",artistId,"accountStatus","Pending"));
    }

    @PostMapping("/artist/login")
    public ResponseEntity<?> artistLogin(@RequestBody Map<String,String> body){
        List<Map<String,Object>> rows=jdbc.query("SELECT aa.artist_id,aa.password_hash,aa.account_status,a.name,a.profile_image,a.specialization FROM artist_accounts aa JOIN artist a ON a.id=aa.artist_id WHERE aa.email=?",
            (rs,n)->Map.of("artistId",rs.getInt("artist_id"),"hash",rs.getString("password_hash"),"status",rs.getString("account_status"),
                "name",rs.getString("name"),"profileImage",rs.getString("profile_image"),"specialization",rs.getString("specialization")),body.getOrDefault("email","").trim());
        if(rows.isEmpty())return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error","Invalid credentials"));
        Map<String,Object> row=rows.get(0);
        if(!passwordEncoder.matches(body.getOrDefault("password",""),row.get("hash").toString()))return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error","Invalid credentials"));
        if(!"Approved".equals(row.get("status")))return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("error","Account is not approved"));
        return ResponseEntity.ok(Map.of("authenticated",true,"artistId",row.get("artistId"),"name",row.get("name"),"profileImage",row.get("profileImage"),"specialization",row.get("specialization")));
    }

    @PutMapping("/artist/{id}/profile")
    public ResponseEntity<?> updateArtistProfile(@PathVariable int id,@RequestBody Map<String,Object> body){
        jdbc.update("UPDATE artist SET name=?,profile_image=?,biography=?,specialization=?,location=?,years_experience=? WHERE id=?",
            body.getOrDefault("name",""),body.getOrDefault("profileImage",""),body.getOrDefault("biography",""),body.getOrDefault("specialization",""),
            body.getOrDefault("location",""),Integer.parseInt(body.getOrDefault("yearsExperience","0").toString()),id);
        return ResponseEntity.ok(Map.of("updated",true));
    }

    @GetMapping("/artist/{id}/artworks")
    public List<Artwork> artistArtworks(@PathVariable int id){
        return jdbc.query("SELECT id,title,artist_id,artist_name,category,description,price,image_url,status,approval_status,dimensions,medium,rejection_reason FROM artwork WHERE artist_id=? ORDER BY id",
            (rs,n)->{Artwork a=new Artwork(rs.getInt("id"),rs.getString("title"),rs.getInt("artist_id"),rs.getString("artist_name"),rs.getString("category"),rs.getString("description"),rs.getDouble("price"),rs.getString("image_url"),rs.getString("status"));a.setApprovalStatus(rs.getString("approval_status"));a.setDimensions(rs.getString("dimensions"));a.setMedium(rs.getString("medium"));a.setRejectionReason(rs.getString("rejection_reason"));return a;},id);
    }

    @PostMapping("/artist/{id}/artworks")
    public ResponseEntity<?> uploadArtistArtwork(@PathVariable int id,@RequestBody Map<String,Object> body){
        Integer exists=jdbc.queryForObject("SELECT COUNT(*) FROM artist WHERE id=?",Integer.class,id);
        if(exists==null||exists==0)return ResponseEntity.notFound().build();
        String title=body.getOrDefault("title","").toString();
        if(title.isBlank())return ResponseEntity.badRequest().body(Map.of("error","Artwork title is required"));
        Integer artworkId=jdbc.queryForObject("SELECT COALESCE(MAX(id),100)+1 FROM artwork",Integer.class);
        String artistName=jdbc.queryForObject("SELECT name FROM artist WHERE id=?",String.class,id);
        jdbc.update("INSERT INTO artwork(id,title,artist_id,artist_name,category,description,price,image_url,status,approval_status,dimensions,medium) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
            artworkId,title,id,artistName,body.getOrDefault("category","Contemporary"),body.getOrDefault("description",""),
            Double.parseDouble(body.getOrDefault("price","0").toString()),body.getOrDefault("imageUrl",""),"Available","Pending",
            body.getOrDefault("dimensions",""),body.getOrDefault("medium",""));
        for(Object image:((List<?>)body.getOrDefault("additionalImages",List.of()))){
            String url=image.toString();if(!url.isBlank())jdbc.update("INSERT INTO artwork_images(artwork_id,image_url,is_main) VALUES(?,?,?)",artworkId,url,false);
        }
        Artwork artwork=dao.findById(artworkId);bst.insert(artwork);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("artworkId",artworkId,"approvalStatus","Pending"));
    }

    @PutMapping("/artist/{artistId}/artworks/{artworkId}")
    public ResponseEntity<?> updateArtistArtwork(@PathVariable int artistId,@PathVariable int artworkId,@RequestBody Map<String,Object> body){
        Integer count=jdbc.queryForObject("SELECT COUNT(*) FROM artwork WHERE id=? AND artist_id=?",Integer.class,artworkId,artistId);
        if(count==null||count==0)return ResponseEntity.notFound().build();
        jdbc.update("UPDATE artwork SET title=?,category=?,description=?,price=?,image_url=?,dimensions=?,medium=? WHERE id=?",
            body.getOrDefault("title",""),body.getOrDefault("category",""),body.getOrDefault("description",""),Double.parseDouble(body.getOrDefault("price","0").toString()),body.getOrDefault("imageUrl",""),body.getOrDefault("dimensions",""),body.getOrDefault("medium",""),artworkId);
        return ResponseEntity.ok(Map.of("updated",true));
    }

    @DeleteMapping("/artist/{artistId}/artworks/{artworkId}")
    public ResponseEntity<?> deleteArtistArtwork(@PathVariable int artistId,@PathVariable int artworkId){
        Integer count=jdbc.queryForObject("SELECT COUNT(*) FROM artwork WHERE id=? AND artist_id=?",Integer.class,artworkId,artistId);
        if(count==null||count==0)return ResponseEntity.notFound().build();
        dao.delete(artworkId);bst.delete(artworkId);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/admin/artists/{id}/approve")
    public ResponseEntity<?> approveArtist(@PathVariable int id){
        jdbc.update("UPDATE artist SET profile_status='Approved' WHERE id=?",id);
        jdbc.update("UPDATE artist_accounts SET account_status='Approved' WHERE artist_id=?",id);
        return ResponseEntity.ok(Map.of("approved",true));
    }

    @PostMapping("/admin/artists/{id}/suspend")
    public ResponseEntity<?> suspendArtist(@PathVariable int id){
        jdbc.update("UPDATE artist SET profile_status='Suspended' WHERE id=?",id);
        jdbc.update("UPDATE artist_accounts SET account_status='Suspended' WHERE artist_id=?",id);
        return ResponseEntity.ok(Map.of("suspended",true));
    }

    @GetMapping("/admin/artists")
    public List<Map<String,Object>> adminArtists(){
        return jdbc.query("SELECT a.id,a.name,a.email,a.profile_image,a.specialization,a.location,COALESCE(aa.account_status,a.profile_status,'Pending') account_status FROM artist a LEFT JOIN artist_accounts aa ON aa.artist_id=a.id ORDER BY a.id",
            (rs,n)->Map.of("id",rs.getInt("id"),"name",rs.getString("name"),"email",rs.getString("email"),"profileImage",rs.getString("profile_image"),"specialization",rs.getString("specialization"),"location",rs.getString("location"),"accountStatus",rs.getString("account_status")));
    }

    @PostMapping("/admin/artworks/{id}/approve")
    public ResponseEntity<?> approveArtwork(@PathVariable int id){
        jdbc.update("UPDATE artwork SET approval_status='Approved',rejection_reason=NULL WHERE id=?",id);
        Artwork artwork=dao.findById(id);if(artwork!=null)bst.insert(artwork);
        return ResponseEntity.ok(Map.of("approved",true));
    }

    @PostMapping("/admin/artworks/{id}/reject")
    public ResponseEntity<?> rejectArtwork(@PathVariable int id,@RequestBody(required=false) Map<String,String> body){
        String reason=body==null?"Rejected":body.getOrDefault("reason","Rejected by administrator");
        jdbc.update("UPDATE artwork SET approval_status='Rejected',rejection_reason=? WHERE id=?",reason,id);bst.delete(id);
        return ResponseEntity.ok(Map.of("rejected",true));
    }

    @PostMapping("/orders")
    @Transactional
    public ResponseEntity<?> createOrder(@RequestBody Map<String,Object> body){
        int artworkId=Integer.parseInt(body.get("artworkId").toString());
        Artwork artwork=dao.findById(artworkId);
        if(artwork==null)return ResponseEntity.notFound().build();
        if(!"Available".equalsIgnoreCase(artwork.getStatus()))return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error","Artwork is already sold or unavailable"));
        String name=body.getOrDefault("buyerName","").toString();
        if(name.isBlank())return ResponseEntity.badRequest().body(Map.of("error","Buyer name is required"));
        jdbc.update("INSERT INTO customers(name,email,phone) VALUES(?,?,?)",name,body.getOrDefault("buyerEmail",""),body.getOrDefault("buyerPhone",""));
        Integer customerId=jdbc.queryForObject("SELECT MAX(id) FROM customers",Integer.class);
        String code="ORD-"+System.currentTimeMillis();
        jdbc.update("INSERT INTO purchase_orders(order_code,artwork_id,customer_id,buyer_name,buyer_email,buyer_phone,order_status,total_amount,order_date) VALUES(?,?,?,?,?,?,?,?,CURRENT_DATE)",
            code,artworkId,customerId,name,body.getOrDefault("buyerEmail",""),body.getOrDefault("buyerPhone",""),"Confirmed",artwork.getPrice());
        artwork.setStatus("Sold");dao.update(artwork);bst.insert(artwork);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("orderCode",code,"status","Confirmed","artworkId",artworkId));
    }

    @GetMapping("/admin/orders")
    public List<Map<String,Object>> orders(){
        return jdbc.query("SELECT po.id,po.order_code,po.artwork_id,po.buyer_name,po.buyer_email,po.buyer_phone,po.order_status,po.total_amount,po.order_date,a.title artwork_title FROM purchase_orders po JOIN artwork a ON a.id=po.artwork_id ORDER BY po.id DESC",
            (rs,n)->Map.of("id",rs.getInt("id"),"orderCode",rs.getString("order_code"),"artworkId",rs.getInt("artwork_id"),"buyerName",rs.getString("buyer_name"),"buyerEmail",rs.getString("buyer_email"),"buyerPhone",rs.getString("buyer_phone"),"orderStatus",rs.getString("order_status"),"totalAmount",rs.getDouble("total_amount"),"orderDate",rs.getString("order_date"),"artworkTitle",rs.getString("artwork_title")));
    }
}
