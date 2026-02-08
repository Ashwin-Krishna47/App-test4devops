package com.bookhub.service;
import com.bookhub.dto.*;
import com.bookhub.entity.*;
import com.bookhub.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {
    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final UserRepository userRepository;
    
    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }
    
    @Transactional
    public OrderDTO createOrder(CreateOrderRequest request) {
        User user = getCurrentUser();
        List<Cart> cartItems = cartRepository.findByUser(user);
        if (cartItems.isEmpty()) throw new RuntimeException("Cart is empty");
        
        BigDecimal total = cartItems.stream()
                .map(c -> c.getBook().getPrice().multiply(BigDecimal.valueOf(c.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        Order order = Order.builder().user(user).totalAmount(total).status(Order.OrderStatus.PENDING)
                .shippingAddress(request.getShippingAddress()).build();
        
        List<OrderItem> orderItems = cartItems.stream().map(cart -> 
                OrderItem.builder().order(order).book(cart.getBook())
                    .quantity(cart.getQuantity()).price(cart.getBook().getPrice()).build()
        ).collect(Collectors.toList());
        
        order.setOrderItems(orderItems);
        Order savedOrder = orderRepository.save(order);
        cartRepository.deleteByUser(user);
        return convertToDTO(savedOrder);
    }
    
    public List<OrderDTO> getMyOrders() {
        return orderRepository.findByUserOrderByCreatedAtDesc(getCurrentUser()).stream()
                .map(this::convertToDTO).collect(Collectors.toList());
    }
    
    private OrderDTO convertToDTO(Order order) {
        return OrderDTO.builder().id(order.getId()).totalAmount(order.getTotalAmount())
                .status(order.getStatus().name()).shippingAddress(order.getShippingAddress())
                .createdAt(order.getCreatedAt())
                .items(order.getOrderItems().stream().map(item ->
                        OrderItemDTO.builder().bookId(item.getBook().getId())
                            .bookTitle(item.getBook().getTitle()).bookAuthor(item.getBook().getAuthor())
                            .quantity(item.getQuantity()).price(item.getPrice()).build()
                ).collect(Collectors.toList())).build();
    }
}