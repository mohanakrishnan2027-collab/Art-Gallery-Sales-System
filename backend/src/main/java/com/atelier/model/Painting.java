package com.atelier.model;
public class Painting extends Artwork {
    public Painting(){}
    public Painting(int id,String title,Integer artistId,String artistName,String category,String description,double price,String imageUrl,String status){
        super(id,title,artistId,artistName,category,description,price,imageUrl,status);
    }
    public String artworkDescription(){return "Painting: " + getTitle();}
}
