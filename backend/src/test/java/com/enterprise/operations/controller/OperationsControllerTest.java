package com.enterprise.operations.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(properties = "app.cors.allowed-origin-patterns=http://localhost:5173,https://frontend-lmad-*-dushyantkumar-projects.vercel.app")
@AutoConfigureMockMvc
class OperationsControllerTest {
    @Autowired MockMvc mockMvc;

    @Test
    void dashboardReturnsOperationsData() throws Exception {
        mockMvc.perform(get("/api/dashboard"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.healthScore").value(98))
            .andExpect(jsonPath("$.tasks").isArray());
    }

    @Test
    void chatRejectsBlankMessage() throws Exception {
        mockMvc.perform(post("/api/chat")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"message\":\" \"}"))
            .andExpect(status().isBadRequest());
    }

    @Test
    void allowsVercelPreviewOrigin() throws Exception {
        mockMvc.perform(options("/api/dashboard")
                .header("Origin", "https://frontend-lmad-k37sjx9a3-dushyantkumar-projects.vercel.app")
                .header("Access-Control-Request-Method", "GET"))
            .andExpect(status().isOk())
            .andExpect(header().string(
                "Access-Control-Allow-Origin",
                "https://frontend-lmad-k37sjx9a3-dushyantkumar-projects.vercel.app"));
    }
}
