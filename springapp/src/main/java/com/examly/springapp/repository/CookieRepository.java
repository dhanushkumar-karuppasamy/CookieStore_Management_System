package com.examly.springapp.repository;

import org.springframework.stereotype.Repository;
import com.examly.springapp.model.Cookie;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

@Repository
public interface CookieRepository extends JpaRepository<Cookie, Long> {
    List<Cookie> findByFlavor(String flavor);
    List<Cookie> findAllByOrderByPriceAsc();
    Page<Cookie> findAll(Pageable pageable);
    Page<Cookie> findByIsAvailable(boolean isAvailable, Pageable pageable);
    Page<Cookie> findByCategoryOrderByPriceAsc(String category, Pageable pageable);
    
    @Query("SELECT c FROM Cookie c WHERE LOWER(c.cookieName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(c.flavor) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<Cookie> searchCookies(String keyword, Pageable pageable);
}