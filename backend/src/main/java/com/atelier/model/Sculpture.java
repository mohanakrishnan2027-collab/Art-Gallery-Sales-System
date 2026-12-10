package com.atelier.model;
public class Sculpture extends Artwork {
    public Sculpture(){}
    public Sculpture(int id,String title,Integer artistId,String artistName,String category,String description,double price,String imageUrl,String status){
        super(id,title,artistId,artistName,category,description,price,imageUrl,status);
    }
    public String artworkDescription(){return "Sculpture: " + getTitle();}
}
