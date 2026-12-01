package com.enterprise.operations.controller;

import com.enterprise.operations.model.Approval;
import com.enterprise.operations.model.ChatRequest;
import com.enterprise.operations.service.OperationsService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class OperationsController {
    private final OperationsService operationsService;

    public OperationsController(OperationsService operationsService) {
        this.operationsService = operationsService;
    }

    @GetMapping("/dashboard")
    public Map<String, Object> dashboard() {
        return operationsService.dashboard();
    }

    @PostMapping("/chat")
    public Map<String, Object> chat(@Valid @RequestBody ChatRequest request) {
        return operationsService.chat(request.message());
    }

    public record ApprovalRequest(@NotBlank String title, @NotBlank String action) {}

    @PostMapping("/approvals")
    public Approval createApproval(@Valid @RequestBody ApprovalRequest request) {
        return operationsService.requestApproval(request.title(), request.action());
    }

    @PatchMapping("/approvals/{id}")
    public ResponseEntity<Approval> decideApproval(
        @PathVariable String id,
        @RequestBody Map<String, Boolean> decision
    ) {
        Approval approval = operationsService.decideApproval(id, Boolean.TRUE.equals(decision.get("approved")));
        return approval == null ? ResponseEntity.notFound().build() : ResponseEntity.ok(approval);
    }
}
