"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  User,
  ArrowRight,
  Loader2,
  Info,
  Eye,
  EyeOff,
} 

from "lucide-react";
import { C, inputStyle } from "@/lib/theme";
import { Card, Btn, Label, Logo } from "./ui";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const router = useRouter();

  const [username, setU] = useState("");
  const [password, setP] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    
    if (!username.trim() || !password.trim()) {
      setErr("Username and Password are required.");
      return;
    }

    setBusy(true);
    setErr("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error();
      }

      router.push("/admin/dashboard");
    } catch {
      setErr("Invalid username or password.");
      setBusy(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 20,
        background: `linear-gradient(160deg, ${C.primaryDark}, ${C.primary})`,
      }}
    >
      <div style={{ width: "100%", maxWidth: 400 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: 20,
          }}
        >
          <Logo light />
        </div>

        <Card style={{ padding: 30 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: C.primarySoft,
              display: "grid",
              placeItems: "center",
              margin: "0 auto 16px",
            }}
          >
            <ShieldCheck size={26} color={C.primary} />
          </div>

          <div
            className="display"
            style={{
              fontSize: 21,
              fontWeight: 800,
              color: C.ink,
              textAlign: "center",
            }}
          >
            Admin Sign In
          </div>

          <p
            style={{
              fontSize: 13.5,
              color: C.muted,
              textAlign: "center",
              margin: "6px 0 22px",
            }}
          >
            Access is restricted to LSSC administrators.
          </p>

          {/* Username */}

          <div style={{ marginBottom: 14 }}>
            <Label>
              Username <span style={{ color: "#DC2626" }}>*</span>
            </Label>

            <div style={{ position: "relative" }}>
              <User
                size={16}
                color={C.faint}
                style={{
                  position: "absolute",
                  left: 12,
                  top: 12,
                }}
              />

              <input
                required
                value={username}
                onChange={(e) => setU(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                placeholder="Enter username"
                style={{
                  ...inputStyle,
                  paddingLeft: 36,
                }}
              />
            </div>
          </div>

          {/* Password */}

      <div style={{ marginBottom: 8 }}>
  <Label>
    Password <span style={{ color: "#DC2626" }}>*</span>
  </Label>

  <div style={{ position: "relative" }}>
    <Lock
      size={16}
      color={C.faint}
      style={{
        position: "absolute",
        left: 12,
        top: 12,
      }}
    />

    <input
      required
      type={showPassword ? "text" : "password"}
      value={password}
      onChange={(e) => setP(e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && submit()}
      placeholder="Enter password"
      style={{
        ...inputStyle,
        paddingLeft: 36,
        paddingRight: 42,
      }}
    />

    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      style={{
        position: "absolute",
        right: 10,
        top: "50%",
        transform: "translateY(-50%)",
        border: "none",
        background: "transparent",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 0,
      }}
    >
      {showPassword ? (
        <EyeOff size={18} color={C.faint} />
      ) : (
        <Eye size={18} color={C.faint} />
      )}
    </button>
  </div>
</div>

          {/* Demo Credentials */}

          <div
            style={{
              marginTop: 16,
              padding: 14,
              borderRadius: 12,
              border: "1px solid #D6E4FF",
              background: "#F7FAFF",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 10,
                fontWeight: 700,
                color: C.primary,
                fontSize: 14,
              }}
            >
              <Info size={16} />
              Demo Credentials
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 6,
                fontSize: 13,
              }}
            >
              <span style={{ color: C.muted }}>User ID</span>
              <strong>Leatherssc</strong>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 13,
              }}
            >
              <span style={{ color: C.muted }}>Password</span>
              <strong>Leatherssc@123</strong>
            </div>
          </div>

          {/* Error */}

          {err && (
            <div
              style={{
                marginTop: 16,
                padding: "10px 12px",
                background: "#FEECEC",
                color: "#B42318",
                borderRadius: 10,
                fontSize: 13,
              }}
            >
              {err}
            </div>
          )}

          {/* Button */}

          <div style={{ marginTop: 22 }}>
            <Btn
              onClick={submit}
              icon={busy ? Loader2 : ArrowRight}
              style={{
                width: "100%",
                opacity: busy ? 0.75 : 1,
                pointerEvents: busy ? "none" : "auto",
              }}
            >
              {busy ? "Signing in..." : "Sign In"}
            </Btn>
          </div>
        </Card>

        <div
          style={{
            textAlign: "center",
            marginTop: 16,
          }}
        >
          <Link
            href="/"
            style={{
              color: "rgba(255,255,255,.85)",
              fontSize: 13,
              textDecoration: "none",
            }}
          >
            ← Back to Public Portal
          </Link>
        </div>
      </div>
    </div>
  );
}