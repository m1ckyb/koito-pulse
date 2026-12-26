package handlers

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gabehf/koito/internal/cfg"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestGetCfgHandlerLoginGate(t *testing.T) {
	t.Cleanup(func() {
		cfg.SetLoginGate(false)
	})

	cfg.SetLoginGate(false)
	rec := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodGet, "/apis/web/v1/config", nil)
	GetCfgHandler().ServeHTTP(rec, req)
	require.Equal(t, http.StatusOK, rec.Code)

	var body ServerConfig
	require.NoError(t, json.NewDecoder(rec.Body).Decode(&body))
	assert.False(t, body.LoginGate)

	cfg.SetLoginGate(true)
	rec = httptest.NewRecorder()
	req = httptest.NewRequest(http.MethodGet, "/apis/web/v1/config", nil)
	GetCfgHandler().ServeHTTP(rec, req)
	require.Equal(t, http.StatusOK, rec.Code)

	require.NoError(t, json.NewDecoder(rec.Body).Decode(&body))
	assert.True(t, body.LoginGate)
}
