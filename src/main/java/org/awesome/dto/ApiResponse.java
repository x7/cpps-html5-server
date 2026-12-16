package org.awesome.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import org.awesome.game.errors.ErrorKey;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.Map;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponse {
    private final ApiResponseType apiResponseType;
    private final Map<String, Object> data;
    private final String errorKey;
    private final int statusCode;
    private final String statusText;

    public ApiResponse(Map<String, Object> data) {
        this(ApiResponseType.SUCCESS, data, null, HttpStatus.OK);
    }

    public ApiResponse(ErrorKey errorKey, HttpStatus status) {
        this(ApiResponseType.ERROR, null, errorKey.getKey(), status);
    }

    public ApiResponse(ErrorKey errorKey, Map<String, Object> data, HttpStatus status) {
        this(ApiResponseType.ERROR, data, errorKey.getKey(), status);
    }

    private ApiResponse(ApiResponseType apiResponseType, Map<String, Object> data, String errorKey, HttpStatus status) {
        this.apiResponseType = apiResponseType;
        this.data = data;
        this.errorKey = errorKey;
        this.statusCode = status.value();
        this.statusText = status.getReasonPhrase();
    }

    public ApiResponseType getApiResponseType() {
        return apiResponseType;
    }

    public Map<String, Object> getData() {
        return data;
    }

    public String getErrorKey() {
        return errorKey;
    }

    public int getStatusCode() {
        return statusCode;
    }

    public String getStatusText() {
        return statusText;
    }

    public ResponseEntity<ApiResponse> send() {
        return ResponseEntity.status(statusCode).body(this);
    }
}
