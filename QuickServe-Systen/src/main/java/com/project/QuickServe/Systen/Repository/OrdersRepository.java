package com.project.QuickServe.Systen.Repository;

import com.project.QuickServe.Systen.Models.Orders;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrdersRepository extends JpaRepository<Orders,Long> {
}
