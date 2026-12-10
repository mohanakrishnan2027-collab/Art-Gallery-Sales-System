package com.atelier.bst;

import com.atelier.model.Artwork;
import java.util.ArrayList;
import java.util.List;

public class ArtworkBST {
    private static class Node {
        Artwork artwork;
        Node left,right;
        Node(Artwork artwork){this.artwork=artwork;}
    }
    private Node root;

    public void insert(Artwork artwork){ root = insert(root,artwork); }
    private Node insert(Node node,Artwork artwork){
        if(node==null)return new Node(artwork);
        if(artwork.getId()<node.artwork.getId())node.left=insert(node.left,artwork);
        else if(artwork.getId()>node.artwork.getId())node.right=insert(node.right,artwork);
        else node.artwork=artwork;
        return node;
    }
    public SearchResult search(int id){
        List<Integer> path=new ArrayList<>();
        Node node=root;
        while(node!=null){
            path.add(node.artwork.getId());
            if(id==node.artwork.getId())return new SearchResult(true,node.artwork,path);
            node=id<node.artwork.getId()?node.left:node.right;
        }
        return new SearchResult(false,null,path);
    }
    public void delete(int id){root=delete(root,id);}
    private Node delete(Node node,int id){
        if(node==null)return null;
        if(id<node.artwork.getId())node.left=delete(node.left,id);
        else if(id>node.artwork.getId())node.right=delete(node.right,id);
        else{
            if(node.left==null)return node.right;
            if(node.right==null)return node.left;
            Node successor=node.right;
            while(successor.left!=null)successor=successor.left;
            node.artwork=successor.artwork;
            node.right=delete(node.right,successor.artwork.getId());
        }
        return node;
    }
    public List<Integer> inorder(){List<Integer> r=new ArrayList<>();inorder(root,r);return r;}
    private void inorder(Node n,List<Integer> r){if(n!=null){inorder(n.left,r);r.add(n.artwork.getId());inorder(n.right,r);}}
    public List<Integer> preorder(){List<Integer> r=new ArrayList<>();preorder(root,r);return r;}
    private void preorder(Node n,List<Integer> r){if(n!=null){r.add(n.artwork.getId());preorder(n.left,r);preorder(n.right,r);}}
    public List<Integer> postorder(){List<Integer> r=new ArrayList<>();postorder(root,r);return r;}
    private void postorder(Node n,List<Integer> r){if(n!=null){postorder(n.left,r);postorder(n.right,r);r.add(n.artwork.getId());}}

    public record SearchResult(boolean found, Artwork artwork, List<Integer> path){}
}
