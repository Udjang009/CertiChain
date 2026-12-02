import { describe, expect, it } from "vitest";
import { isExpectedWallet } from "@/lib/solana";

describe("CertiChain issuer wallet", () => {
  it("accepts only the configured Phantom address", () => {
    expect(isExpectedWallet("5FRgsVonKt8rgaFyCi8RcwVP2cEcWyR265HrfdkHDz2Y")).toBe(true);
    expect(isExpectedWallet("11111111111111111111111111111111")).toBe(false);
  });
});