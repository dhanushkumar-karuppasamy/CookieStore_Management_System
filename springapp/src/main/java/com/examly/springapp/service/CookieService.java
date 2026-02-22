package com.examly.springapp.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.examly.springapp.model.Cookie;
import com.examly.springapp.repository.CookieRepository;

@Service
public class CookieService {
    
    @Autowired
    private CookieRepository cookieRepository;

    @Transactional
    public Cookie saveCookie(Cookie cookie) {
        return cookieRepository.save(cookie);
    }

    public List<Cookie> getAllCookies() {
        return cookieRepository.findAll();
    }

    public Page<Cookie> getCookiesPaginated(Pageable pageable) {
        return cookieRepository.findAll(pageable);
    }

    public Page<Cookie> searchCookies(String keyword, Pageable pageable) {
        return cookieRepository.searchCookies(keyword, pageable);
    }

    public List<Cookie> getCookiesByFlavor(String flavor) {
        return cookieRepository.findByFlavor(flavor);
    }

    public List<Cookie> getCookiesSortedByPrice() {
        return cookieRepository.findAllByOrderByPriceAsc();
    }

    public Cookie getCookieById(Long id) {
        return cookieRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cookie not found with id: " + id));
    }

    @Transactional
    public Cookie updateCookie(Long id, Cookie cookieDetails) {
        Cookie cookie = getCookieById(id);
        cookie.setCookieName(cookieDetails.getCookieName());
        cookie.setFlavor(cookieDetails.getFlavor());
        cookie.setPrice(cookieDetails.getPrice());
        cookie.setQuantityAvailable(cookieDetails.getQuantityAvailable());
        cookie.setDescription(cookieDetails.getDescription());
        cookie.setImageUrl(cookieDetails.getImageUrl());
        cookie.setCategory(cookieDetails.getCategory());
        cookie.setIsAvailable(cookieDetails.getIsAvailable());
        return cookieRepository.save(cookie);
    }

    @Transactional
    public void deleteCookie(Long id) {
        cookieRepository.deleteById(id);
    }
}