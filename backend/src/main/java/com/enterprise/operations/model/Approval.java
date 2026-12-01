package com.enterprise.operations.model;

import java.time.Instant;

public record Approval(
    String id,
    String title,
    String requestedBy,
    String action,
    String status,
    Instant createdAt
) {}
