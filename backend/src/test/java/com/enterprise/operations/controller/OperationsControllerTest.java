package com.enterprise.operations.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.security.test.context.support.WithMockUser;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(properties = {
    "app.cors.allowed-origin-patterns=http://localhost:5173,https://frontend-lmad-*-dushyantkumar-projects.vercel.app",
    "app.admin.password=test-password"
})
@AutoConfigureMockMvc
class OperationsControllerTest {
    @Autowired MockMvc mockMvc;

    @Test
    @WithMockUser(roles = "ADMIN")
    void dashboardReturnsOperationsData() throws Exception {
        mockMvc.perform(get("/api/dashboard"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.healthScore").value(98))
            .andExpect(jsonPath("$.tasks").isArray());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void chatRejectsBlankMessage() throws Exception {
        mockMvc.perform(post("/api/chat").with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"message\":\" \"}"))
            .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void allowsVercelPreviewOrigin() throws Exception {
        mockMvc.perform(options("/api/dashboard")
                .header("Origin", "https://frontend-lmad-k37sjx9a3-dushyantkumar-projects.vercel.app")
                .header("Access-Control-Request-Method", "GET"))
            .andExpect(status().isOk())
            .andExpect(header().string(
                "Access-Control-Allow-Origin",
                "https://frontend-lmad-k37sjx9a3-dushyantkumar-projects.vercel.app"));
    }

    @Test
    void operationsRequireAuthentication() throws Exception {
        mockMvc.perform(get("/api/dashboard"))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void anonymousSessionReceivesCsrfToken() throws Exception {
        mockMvc.perform(get("/api/session"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.authenticated").value(false))
            .andExpect(jsonPath("$.csrfToken").isNotEmpty());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void stateChangingRequestsRequireCsrfToken() throws Exception {
        mockMvc.perform(post("/api/approvals")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"title\":\"Test\",\"action\":\"Test\"}"))
            .andExpect(status().isForbidden());
    }

    @Test
    void adminCanSignInAndUseSessionProtectedApi() throws Exception {
        MvcResult login = mockMvc.perform(post("/api/login")
                .with(csrf())
                .param("username", "admin")
                .param("password", "test-password"))
            .andExpect(status().isNoContent())
            .andReturn();

        mockMvc.perform(get("/api/dashboard")
                .session((MockHttpSession) login.getRequest().getSession(false)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.activeOperations").value(3));
    }
}
