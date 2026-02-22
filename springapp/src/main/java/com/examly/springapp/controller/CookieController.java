package com.examly.springapp.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.examly.springapp.model.Cookie;
import com.examly.springapp.service.CookieService;

@CrossOrigin
@RestController
@RequestMapping("/api/cookies")
public class CookieController {
    
    @Autowired
    private CookieService cookieService;

    @PostMapping("/addCookie")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<Cookie> addCookie(@RequestBody Cookie cookie) {
        return ResponseEntity.ok(cookieService.saveCookie(cookie));
    }

    @GetMapping("/allCookies")
    public ResponseEntity<List<Cookie>> getAllCookies() {
        return ResponseEntity.ok(cookieService.getAllCookies());
    }

    @GetMapping("/paginated")
    public ResponseEntity<Page<Cookie>> getCookiesPaginated(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir
    ) {
        Sort sort = sortDir.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return ResponseEntity.ok(cookieService.getCookiesPaginated(pageable));
    }

    @GetMapping("/search")
    public ResponseEntity<Page<Cookie>> searchCookies(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(cookieService.searchCookies(keyword, pageable));
    }

    @GetMapping("/byFlavor")
    public ResponseEntity<List<Cookie>> getCookiesByFlavor(@RequestParam String flavor) {
        return ResponseEntity.ok(cookieService.getCookiesByFlavor(flavor));
    }

    @GetMapping("/sortedByPrice")
    public ResponseEntity<List<Cookie>> getCookiesSortedByPrice() {
        return ResponseEntity.ok(cookieService.getCookiesSortedByPrice());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Cookie> getCookieById(@PathVariable Long id) {
        return ResponseEntity.ok(cookieService.getCookieById(id));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<Cookie> updateCookie(@PathVariable Long id, @RequestBody Cookie cookie) {
        return ResponseEntity.ok(cookieService.updateCookie(id, cookie));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<Void> deleteCookie(@PathVariable Long id) {
        cookieService.deleteCookie(id);
        return ResponseEntity.ok().build();
    }
}