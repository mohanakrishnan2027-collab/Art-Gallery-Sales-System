package com.atelier.model;

public class Artwork {
    private int id;
    private String title;
    private Integer artistId;
    private String artistName;
    private String category;
    private String description;
    private double price;
    private String imageUrl;
    private String status;
    private String approvalStatus;
    private String dimensions;
    private String medium;
    private String rejectionReason;

    public Artwork() {}
    public Artwork(int id, String title, Integer artistId, String artistName, String category,
                   String description, double price, String imageUrl, String status) {
        this.id=id; this.title=title; this.artistId=artistId; this.artistName=artistName;
        this.category=category; this.description=description; this.price=price;
        this.imageUrl=imageUrl; this.status=status;
    }
    public int getId(){return id;} public void setId(int id){this.id=id;}
    public String getTitle(){return title;} public void setTitle(String title){this.title=title;}
    public Integer getArtistId(){return artistId;} public void setArtistId(Integer artistId){this.artistId=artistId;}
    public String getArtistName(){return artistName;} public void setArtistName(String artistName){this.artistName=artistName;}
    public String getCategory(){return category;} public void setCategory(String category){this.category=category;}
    public String getDescription(){return description;} public void setDescription(String description){this.description=description;}
    public double getPrice(){return price;} public void setPrice(double price){this.price=price;}
    public String getImageUrl(){return imageUrl;} public void setImageUrl(String imageUrl){this.imageUrl=imageUrl;}
    public String getStatus(){return status;} public void setStatus(String status){this.status=status;}
    public String getApprovalStatus(){return approvalStatus;} public void setApprovalStatus(String approvalStatus){this.approvalStatus=approvalStatus;}
    public String getDimensions(){return dimensions;} public void setDimensions(String dimensions){this.dimensions=dimensions;}
    public String getMedium(){return medium;} public void setMedium(String medium){this.medium=medium;}
    public String getRejectionReason(){return rejectionReason;} public void setRejectionReason(String rejectionReason){this.rejectionReason=rejectionReason;}
}
