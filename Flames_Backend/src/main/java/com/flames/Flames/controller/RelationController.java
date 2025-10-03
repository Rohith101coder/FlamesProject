package com.flames.Flames.controller;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.flames.Flames.model.Names;

@RestController
@RequestMapping("relation")
@CrossOrigin(origins = "*")
public class RelationController {

    @PostMapping
    public String getRelation(@RequestBody Names names){
        String s1=names.getPerson1();
        String s2=names.getPerson2();
         int rem_Char=getRemainingChar(s1, s2);

        if(rem_Char==0) return "Perfect Match (same Names!)";

        List<Character> flames=new ArrayList<>(Arrays.asList('F','L','A','M','E','S'));

        int idx=0;
        while(flames.size()>1){
            idx=(idx+rem_Char-1)%flames.size();
            flames.remove(idx);
        }
        char res=flames.get(0);

        switch (res) {
            case 'F':return "Friendship Relation";
            case 'L':return "Love Relation";
            case 'A':return "Having Affection";
            case 'M':return "Marriage Relation";
            case 'E':return "Enemy Relation";
            case 'S':return "Sister Relation";
        }
        return "Unknown";
    }


     public int getRemainingChar(String s1,String s2){
        s1=s1.toLowerCase().replaceAll("\\s", "");
        s2=s2.toLowerCase().replaceAll("\\s", "");
        HashMap<Character,Integer> map=new HashMap<>();
        for(int i=0;i<s1.length();i++){
            map.put(s1.charAt(i), map.getOrDefault(s1.charAt(i), 0)+1);     
        }
        for(int i=0;i<s2.length();i++){
            if(map.containsKey(s2.charAt(i))){
                map.put(s2.charAt(i),map.get(s2.charAt(i))-1);          
            }else{
                map.put(s2.charAt(i), -1);
            }
        }
        HashSet<Character> set=new HashSet<>();
        for (int i = 0; i < s1.length(); i++) {                   
            set.add(s1.charAt(i));
        }
         for (int i = 0; i < s2.length(); i++) {
            set.add(s2.charAt(i));
        }
        int sum=0;
        for(Character i:set){
            sum+=Math.abs(map.get(i));
        }
       return sum;
    }
}
