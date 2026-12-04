package com.enterprise.operations.controller;

import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class SessionController {

    public record SessionResponse(boolean authenticated, String username, String csrfToken) {}

    @GetMapping("/session")
    public SessionResponse session(
        Authentication authentication,
        @RequestAttribute("_csrf") CsrfToken csrfToken
    ) {
        boolean authenticated = authentication != null
            && authentication.isAuthenticated()
            && !(authentication instanceof AnonymousAuthenticationToken);
        return new SessionResponse(
            authenticated,
            authenticated ? authentication.getName() : null,
            csrfToken.getToken());
    }
}
