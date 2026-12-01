package com.enterprise.operations.service;

import com.enterprise.operations.model.Approval;
import com.enterprise.operations.model.OperationTask;
import java.time.Instant;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.stereotype.Service;

@Service
public class OperationsService {
    private final List<OperationTask> tasks = new ArrayList<>(List.of(
        new OperationTask("OPS-1042", "Database migration review", "Platform Team", "IN_PROGRESS", 72),
        new OperationTask("OPS-1045", "Quarterly access audit", "Security", "IN_REVIEW", 48),
        new OperationTask("OPS-1048", "Production release rollout", "Release Team", "SCHEDULED", 15)
    ));

    private final Map<String, Approval> approvals = new LinkedHashMap<>();

    public OperationsService() {
        approvals.put("APR-1021", new Approval(
            "APR-1021", "Grant temporary production access", "Maya Chen",
            "Add 4-hour operator role", "PENDING", Instant.now().minusSeconds(720)));
        approvals.put("APR-1022", new Approval(
            "APR-1022", "Deploy API configuration change", "Alex Morgan",
            "Update rate limits in production", "PENDING", Instant.now().minusSeconds(1260)));
    }

    public Map<String, Object> dashboard() {
        Map<String, Object> dashboard = new LinkedHashMap<>();
        dashboard.put("activeOperations", tasks.size());
        dashboard.put("pendingApprovals", approvals.values().stream().filter(a -> "PENDING".equals(a.status())).count());
        dashboard.put("healthScore", 98);
        dashboard.put("tasks", tasks);
        dashboard.put("approvals", approvals.values());
        return dashboard;
    }

    public Approval requestApproval(String title, String action) {
        String id = "APR-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase();
        Approval approval = new Approval(id, title, "Operations Assistant", action, "PENDING", Instant.now());
        approvals.put(id, approval);
        return approval;
    }

    public Approval decideApproval(String id, boolean approved) {
        Approval current = approvals.get(id);
        if (current == null) {
            return null;
        }
        Approval updated = new Approval(
            current.id(), current.title(), current.requestedBy(), current.action(),
            approved ? "APPROVED" : "REJECTED", current.createdAt());
        approvals.put(id, updated);
        return updated;
    }

    public Map<String, Object> chat(String message) {
        String normalized = message.toLowerCase();
        String answer;
        if (normalized.contains("approval") || normalized.contains("access")) {
            answer = "There are " + approvals.values().stream().filter(a -> "PENDING".equals(a.status())).count()
                + " pending approvals. Sensitive actions remain blocked until an authorized reviewer approves them.";
        } else if (normalized.contains("status") || normalized.contains("operation")) {
            answer = "All monitored operations are healthy. " + tasks.size()
                + " active tasks are being tracked, with the platform health score at 98%.";
        } else {
            answer = "I found relevant operations context for your request. I can summarize active workflows, "
                + "list pending approvals, or draft a human-review request. No sensitive action has been executed.";
        }
        return Map.of(
            "answer", answer,
            "sources", List.of("Operations task registry", "Approval policy"),
            "sensitiveActionSuggested", normalized.contains("approve") || normalized.contains("deploy") || normalized.contains("access")
        );
    }
}
