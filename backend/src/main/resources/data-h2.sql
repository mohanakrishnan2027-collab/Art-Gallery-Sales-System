MERGE INTO artist (id,name,profile_image,biography,specialization,email) KEY(id) VALUES
(1,'Ananya Rao','https://images.unsplash.com/photo-1494790108377-be9c29b29330','Exploring memory and landscape through layered colour.','Abstract Expressionism','ananya@example.com'),
(2,'Kabir Sen','https://images.unsplash.com/photo-1500648767791-00dcc994a43e','A practice grounded in material, ritual and form.','Contemporary Painting','kabir@example.com'),
(3,'Meera Iyer','https://images.unsplash.com/photo-1534528741775-53994a69daeb','Quiet compositions inspired by the natural world.','Modern Landscape','meera@example.com'),
(4,'Mohan Krishnan','https://images.unsplash.com/photo-1506794778202-cad84cf45f1d','Traditional narratives interpreted through contemporary form.','Traditional Painting','mohan@example.com'),
(5,'Leena Kapoor','https://images.unsplash.com/photo-1531123897727-8f129e1688ce','Portraits exploring identity, memory and belonging.','Portrait Art','leena@example.com'),
(6,'Ravi Menon','https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d','Natural textures and coastal atmospheres.','Landscape Art','ravi@example.com'),
(7,'Tara Bose','https://images.unsplash.com/photo-1544005313-94ddf0286df2','Digital worlds shaped by colour and movement.','Digital Art','tara@example.com'),
(8,'Arjun Das','https://images.unsplash.com/photo-1507591064344-4c6ce005b128','Minimal sculptures balancing weight and light.','Sculpture','arjun@example.com'),
(9,'Nisha Varma','https://images.unsplash.com/photo-1488426862026-3ee34a7d66df','Botanical patterns and intricate contemporary motifs.','Contemporary Art','nisha@example.com'),
(10,'Dev Malhotra','https://images.unsplash.com/photo-1504593811423-6dd665756598','Large-scale work at the meeting point of craft and modernism.','Modern Painting','dev@example.com'),
(11,'Sara Khan','https://images.unsplash.com/photo-1534751516642-a1af1ef26a56','Expressive portraits in layered oil and graphite.','Portrait Art','sara@example.com'),
(12,'Ishaan Patel','https://images.unsplash.com/photo-1530268729831-4b0b9e170218','Urban geometry viewed through an abstract lens.','Abstract Art','ishaan@example.com'),
(13,'Priya Nair','https://images.unsplash.com/photo-1524504388940-b1c1722653e1','Landscape studies inspired by monsoon journeys.','Landscape Art','priya@example.com'),
(14,'Aarav Roy','https://images.unsplash.com/photo-1517841905240-472988babdf9','Mixed-media works celebrating culture and folklore.','Traditional Painting','aarav@example.com'),
(15,'Zoya Fernandes','https://images.unsplash.com/photo-1542206395-9feb3edaa68d','Digital collage and imagined architectural spaces.','Digital Art','zoya@example.com');
UPDATE artist SET location='Bengaluru, India',profile_status='Approved',years_experience=12 WHERE id=1;
UPDATE artist SET location='Mumbai, India',profile_status='Approved',years_experience=10 WHERE id=2;
UPDATE artist SET location='Chennai, India',profile_status='Approved',years_experience=9 WHERE id=3;
UPDATE artist SET location='Jaipur, India',profile_status='Approved',years_experience=15 WHERE id=4;
UPDATE artist SET location='Delhi, India',profile_status='Approved',years_experience=8 WHERE id=5;
UPDATE artist SET location='Goa, India',profile_status='Approved',years_experience=11 WHERE id=6;
UPDATE artist SET location='Pune, India',profile_status='Approved',years_experience=6 WHERE id=7;
UPDATE artist SET location='Bengaluru, India',profile_status='Approved',years_experience=13 WHERE id=8;
UPDATE artist SET location='Kochi, India',profile_status='Approved',years_experience=7 WHERE id=9;
UPDATE artist SET location='Mumbai, India',profile_status='Approved',years_experience=14 WHERE id=10;
UPDATE artist SET location='Hyderabad, India',profile_status='Approved',years_experience=8 WHERE id=11;
UPDATE artist SET location='Ahmedabad, India',profile_status='Approved',years_experience=5 WHERE id=12;
UPDATE artist SET location='Thiruvananthapuram, India',profile_status='Approved',years_experience=10 WHERE id=13;
UPDATE artist SET location='Kolkata, India',profile_status='Approved',years_experience=16 WHERE id=14;
UPDATE artist SET location='Panaji, India',profile_status='Approved',years_experience=7 WHERE id=15;
MERGE INTO artwork (id,title,artist_id,artist_name,category,description,price,image_url,status) KEY(id) VALUES
(101,'Silent Horizon',1,'Ananya Rao','Abstract','A meditative study of light, distance and memory.',48000,'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=85','Available'),
(102,'Golden Reverie',2,'Kabir Sen','Modern','Layered forms in ochre and umber explore dreams.',72000,'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=900&q=85','Reserved'),
(103,'Blue Stillness',3,'Meera Iyer','Painting','A quiet blue landscape shaped by rhythm and reflection.',56000,'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=85','Available'),
(104,'Inherited Form',2,'Kabir Sen','Sculpture','A contemporary sculpture rooted in traditional craft.',92000,'https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=900&q=85','Sold');
MERGE INTO artwork (id,title,artist_id,artist_name,category,description,price,image_url,status,approval_status) KEY(id) VALUES
(105,'Monsoon Fields',13,'Priya Nair','Landscape Art','Green fields dissolve beneath rain and evening light.',62000,'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(106,'Crimson Memory',5,'Leena Kapoor','Portrait Art','An intimate portrait tracing memory through warm crimson tones.',78000,'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(107,'Temple of Light',4,'Mohan Krishnan','Traditional Painting','Folk-inspired geometry celebrates ritual and colour.',68000,'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(108,'Pixel Tide',7,'Tara Bose','Digital Art','Oceanic patterns reconstructed through a digital lens.',42000,'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(109,'Quiet Geometry',12,'Ishaan Patel','Abstract Art','Architectural fragments held in a balanced abstract composition.',54000,'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(110,'Still Coast',6,'Ravi Menon','Landscape Art','A serene coastal study shaped by mist and mineral colour.',64000,'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(111,'Inner Orbit',9,'Nisha Varma','Contemporary Art','Organic lines orbit a field of dark botanical colour.',83000,'https://images.unsplash.com/photo-1578301978018-3005759f48f7?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(112,'Weightless',8,'Arjun Das','Sculpture','A balanced sculptural form exploring tension and gravity.',98000,'https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(113,'August Sun',10,'Dev Malhotra','Modern Painting','A radiant summer canvas built with expressive gestures.',76000,'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(114,'Linen and Light',11,'Sara Khan','Portrait Art','Soft natural light reveals a quiet personal portrait.',59000,'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(115,'Festival Thread',14,'Aarav Roy','Traditional Painting','An intricate celebration of handwork and regional memory.',73000,'https://images.unsplash.com/photo-1577083288073-40892c0860a4?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(116,'Imagined Courtyard',15,'Zoya Fernandes','Digital Art','A digital reconstruction of a sunlit architectural courtyard.',46000,'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(117,'Blue Passage',3,'Meera Iyer','Modern Paintings','A luminous passage through blue, grey and reflected light.',87000,'https://images.unsplash.com/photo-1549887534-1541e9326642?auto=format&fit=crop&w=900&q=85','Reserved','Approved'),
(118,'Ash Garden',1,'Ananya Rao','Abstract Art','Dark blossoms emerge across an ashen abstract field.',81000,'https://images.unsplash.com/photo-1577083553452-7f8f2fb3c3bb?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(119,'River Notes',13,'Priya Nair','Landscape Art','Brush notes of river movement and changing weather.',52000,'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(120,'Verde Study',9,'Nisha Varma','Contemporary Art','Botanical forms repeat in deep green and soft ochre.',69000,'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(121,'Clay Horizon',8,'Arjun Das','Sculpture','A warm clay sculpture with a distinctly coastal silhouette.',105000,'https://images.unsplash.com/photo-1561839561-b13bcfe95249?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(122,'Silent Observer',11,'Sara Khan','Portrait Art','A graphite and oil portrait of introspection.',66000,'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(123,'Nomad Pattern',14,'Aarav Roy','Traditional Painting','A layered pattern inspired by nomadic textile traditions.',71000,'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?auto=format&fit=crop&w=900&q=85','Sold','Approved'),
(124,'Chrome Dream',15,'Zoya Fernandes','Digital Art','Reflective forms inhabit an impossible digital room.',51000,'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(125,'Amber Current',12,'Ishaan Patel','Abstract Art','Amber currents cross a cool geometric ground.',57000,'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(126,'Old Harbour',6,'Ravi Menon','Landscape Art','Faded boats gather beneath a northern harbour sky.',74000,'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(127,'The Seer',5,'Leena Kapoor','Portrait Art','A contemplative portrait in ochre and charcoal.',79000,'https://images.unsplash.com/photo-1542740348-39501cd6e2b4?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(128,'Procession',4,'Mohan Krishnan','Traditional Painting','A rhythmic procession rendered in symbolic forms.',89000,'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(129,'Neon Still Life',7,'Tara Bose','Digital Art','Fruit and vessels reimagined in saturated digital light.',43000,'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=85','Available','Approved'),
(130,'After Rain',10,'Dev Malhotra','Modern Painting','The surface and sky appear to merge after rainfall.',85000,'https://images.unsplash.com/photo-1579541671172-43429ce17aca?auto=format&fit=crop&w=900&q=85','Available','Approved');
MERGE INTO admin(id,username,password_hash,full_name) KEY(id) VALUES (1,'admin','$2a$10$demoHashOnlyForLocalDevelopment','Gallery Administrator');
MERGE INTO exhibition(id,name,image_url,description,exhibition_date,venue,status) KEY(id) VALUES
(1,'Forms of Tomorrow','https://images.unsplash.com/photo-1554907984-15263bfd63bd','An immersive presentation of five artists redefining material, scale and visual language.','2026-01-12','The Main Gallery','Upcoming');
