package com.enterprise.operations.model;

public record OperationTask(
    String id,
    String name,
    String owner,
    String status,
    int progress
) {}
