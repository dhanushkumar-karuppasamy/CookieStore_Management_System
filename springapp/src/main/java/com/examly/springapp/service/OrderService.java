package com.examly.springapp.service;

import com.examly.springapp.dto.OrderItemRequest;
import com.examly.springapp.dto.OrderRequest;
import com.examly.springapp.model.*;
import com.examly.springapp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private CookieRepository cookieRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public Order createOrder(OrderRequest request, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Order order = new Order();
        order.setUser(user);
        order.setDeliveryAddress(request.getDeliveryAddress());
        order.setContactNumber(request.getContactNumber());
        order.setSpecialInstructions(request.getSpecialInstructions());
        order.setDeliveryDate(request.getDeliveryDate());

        List<OrderItem> orderItems = new ArrayList<>();
        double totalAmount = 0.0;

        for (OrderItemRequest itemRequest : request.getItems()) {
            Cookie cookie = cookieRepository.findById(itemRequest.getCookieId())
                    .orElseThrow(() -> new RuntimeException("Cookie not found"));

            if (cookie.getQuantityAvailable() < itemRequest.getQuantity()) {
                throw new RuntimeException("Insufficient quantity for cookie: " + cookie.getCookieName());
            }

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setCookie(cookie);
            orderItem.setQuantity(itemRequest.getQuantity());
            orderItem.setPrice((double) cookie.getPrice());
            orderItem.setSubtotal(cookie.getPrice() * itemRequest.getQuantity());

            orderItems.add(orderItem);
            totalAmount += orderItem.getSubtotal();

            // Update cookie quantity
            cookie.setQuantityAvailable(cookie.getQuantityAvailable() - itemRequest.getQuantity());
            cookieRepository.save(cookie);
        }

        order.setOrderItems(orderItems);
        order.setTotalAmount(totalAmount);

        return orderRepository.save(order);
    }

    public Page<Order> getAllOrders(Pageable pageable) {
        return orderRepository.findAllByOrderByOrderDateDesc(pageable);
    }

    public Page<Order> getUserOrders(String userEmail, Pageable pageable) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return orderRepository.findByUser(user, pageable);
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }

    @Transactional
    public Order updateOrderStatus(Long id, Order.OrderStatus status) {
        Order order = getOrderById(id);
        order.setStatus(status);
        return orderRepository.save(order);
    }

    @Transactional
    public void cancelOrder(Long id) {
        Order order = getOrderById(id);
        
        // Restore cookie quantities
        for (OrderItem item : order.getOrderItems()) {
            Cookie cookie = item.getCookie();
            cookie.setQuantityAvailable(cookie.getQuantityAvailable() + item.getQuantity());
            cookieRepository.save(cookie);
        }
        
        order.setStatus(Order.OrderStatus.CANCELLED);
        orderRepository.save(order);
    }
}