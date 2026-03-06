"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import Image from "next/image";

export function WDPortfolioScroll() {
  return (
    <div className="flex flex-col overflow-hidden bg-white">
      <ContainerScroll
        titleComponent={
          <div className="mb-6">
            <span
              style={{
                display: "inline-block",
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "#FF6B00",
                fontWeight: 600,
                marginBottom: "16px",
              }}
            >
              ✦ Ukázka naší práce
            </span>
            <h2
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(28px, 4vw, 52px)",
                lineHeight: 1.1,
                letterSpacing: "-1.5px",
                color: "#1A1A1A",
              }}
            >
              Weby, které prodávají
              <br />
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #FF6B00 0%, #FF8A3D 50%, #FF6B00 100%)",
                  backgroundSize: "200% 200%",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                i bez vás.
              </span>
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "16px",
                color: "#6B7280",
                marginTop: "16px",
                maxWidth: "480px",
                margin: "16px auto 0",
                lineHeight: 1.6,
              }}
            >
              Moderní, rychlý a konverzní web — hotový do 14 dní. Každý projekt
              optimalizovaný pro Google a mobilní zařízení.
            </p>
          </div>
        }
      >
        <Image
          src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1400&q=80&fit=crop"
          alt="Ukázka webu pro klienta L9 AI Studios"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full w-full object-top"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}
