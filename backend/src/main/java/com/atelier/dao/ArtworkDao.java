package com.atelier.dao;

import com.atelier.model.Artwork;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public class ArtworkDao {
    private final JdbcTemplate jdbc;
    public ArtworkDao(JdbcTemplate jdbc){this.jdbc=jdbc;}

    public List<Artwork> findAll(){
        return jdbc.query("SELECT id,title,artist_id,artist_name,category,description,price,image_url,status,approval_status,dimensions,medium,rejection_reason FROM artwork WHERE COALESCE(approval_status,'Approved')='Approved' ORDER BY id",
            (rs,n)->mapArtwork(rs));
    }
    public List<Artwork> findAllAdmin(){
        return jdbc.query("SELECT id,title,artist_id,artist_name,category,description,price,image_url,status,approval_status,dimensions,medium,rejection_reason FROM artwork ORDER BY id",
            (rs,n)->mapArtwork(rs));
    }
    private Artwork mapArtwork(java.sql.ResultSet rs) throws java.sql.SQLException {
        Artwork artwork=new Artwork(rs.getInt("id"),rs.getString("title"),(Integer)rs.getObject("artist_id"),
                rs.getString("artist_name"),rs.getString("category"),rs.getString("description"),
                rs.getDouble("price"),rs.getString("image_url"),rs.getString("status"));
        artwork.setApprovalStatus(rs.getString("approval_status"));
        artwork.setDimensions(rs.getString("dimensions"));
        artwork.setMedium(rs.getString("medium"));
        artwork.setRejectionReason(rs.getString("rejection_reason"));
        return artwork;
    }
    public Artwork findById(int id){
        return jdbc.query("SELECT id,title,artist_id,artist_name,category,description,price,image_url,status FROM artwork WHERE id=?",
            rs->{if(rs.next())return new Artwork(rs.getInt("id"),rs.getString("title"),(Integer)rs.getObject("artist_id"),rs.getString("artist_name"),rs.getString("category"),rs.getString("description"),rs.getDouble("price"),rs.getString("image_url"),rs.getString("status"));return null;},id);
    }
    public void insert(Artwork a){
        jdbc.update("INSERT INTO artwork(id,title,artist_id,artist_name,category,description,price,image_url,status) VALUES(?,?,?,?,?,?,?,?,?)",
            a.getId(),a.getTitle(),a.getArtistId(),a.getArtistName(),a.getCategory(),a.getDescription(),a.getPrice(),a.getImageUrl(),a.getStatus());
    }
    public void update(Artwork a){
        jdbc.update("UPDATE artwork SET title=?,artist_id=?,artist_name=?,category=?,description=?,price=?,image_url=?,status=? WHERE id=?",
            a.getTitle(),a.getArtistId(),a.getArtistName(),a.getCategory(),a.getDescription(),a.getPrice(),a.getImageUrl(),a.getStatus(),a.getId());
    }
    public void delete(int id){jdbc.update("DELETE FROM artwork WHERE id=?",id);}

    public int count(){return jdbc.queryForObject("SELECT COUNT(*) FROM artwork",Integer.class);}
    public int countByStatus(String status){return jdbc.queryForObject("SELECT COUNT(*) FROM artwork WHERE status=?",Integer.class,status);}
    public int artistCount(){return jdbc.queryForObject("SELECT COUNT(*) FROM artist",Integer.class);}
    public int exhibitionCount(){return jdbc.queryForObject("SELECT COUNT(*) FROM exhibition",Integer.class);}
    public double revenue(){Double value=jdbc.queryForObject("SELECT COALESCE(SUM(sale_price),0) FROM sales",Double.class);return value==null?0:value;}
}
