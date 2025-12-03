package com.project.QuickServe.Systen.Models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "order_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String productName;   // or link to Recipe if needed
    private int quantity;
    private double price;

    @ManyToOne
    @JoinColumn(name = "order_id")   // foreign key column in order_items table
    private Orders order;
}