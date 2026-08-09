package com.nestsync.backend.security;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;

@Component
public class JwtUtil {

    // This is our highly classified secret key. 
    // If a hacker doesn't have this exact string, they cannot fake a wristband!
    private static final String SECRET_STRING = "NestSyncSuperSecretKeyThatIsExtremelyLongAndSecure123!";
    private final Key key = Keys.hmacShaKeyFor(SECRET_STRING.getBytes());

    // How long does the wristband last? (10 hours)
    private final long EXPIRATION_TIME = 1000 * 60 * 60 * 10;

    // 1. FORGE THE WRISTBAND: Call this when someone logs in successfully
    public String generateToken(String email) {
        return Jwts.builder()
                .setSubject(email)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }

    // 2. READ THE WRISTBAND: Call this to see whose name is on it
    public String extractEmail(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }

    // 3. VERIFY THE WRISTBAND: Is it real and not expired?
    public boolean validateToken(String token) {
        try {
            Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}