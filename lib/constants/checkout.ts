import { Bank, Currency, Wallet } from "../types/checkout";

export const WALLETS: Wallet[] = [
  {
    id: "metamask",
    name: "Metamask",
    icon: "/images/Rectangle 4410 (3).png",
  },
  {
    id: "rainbow",
    name: "Rainbow",
    icon: "/images/Rectangle 4410 (4).png",
  },
  {
    id: "walletconnect",
    name: "WalletConnect",
    icon: "/images/Rectangle 4410 (5).png",
  },
  {
    id: "other",
    name: "Other Crypto Wallets (Binance, Coinbase, Bybit etc)",
    icon: "/images/Wallet.png",
  },
];

export const CRYPTO_CURRENCIES: Currency[] = [
  {
    id: "eth",
    name: "Ethereum",
    symbol: "ETH",
    icon: "/images/image 6.png",
  },
  {
    id: "usdt-celo",
    name: "USDT - CELO",
    symbol: "USDT",
    icon: "/images/Rectangle 4410.png",
  },
  {
    id: "usdt-ton",
    name: "USDT - TON",
    symbol: "USDT",
    icon: "/images/Rectangle 4410 (5).png",
  },
  {
    id: "usdt-bnb",
    name: "USDT - BNB",
    symbol: "USDT",
    icon: "/images/Rectangle 4410 (2).png",
  },
];

export const FIAT_CURRENCIES: Currency[] = [
  {
    id: "ngn",
    name: "Nigerian Naira",
    symbol: "NGN",
    icon: "/images/image.png",
  },
  {
    id: "usd",
    name: "US Dollar",
    symbol: "USD",
    icon: "/images/united-states.png",
  },
  {
    id: "gbp",
    name: "British Pound",
    symbol: "GBP",
    icon: "/images/united-kingdom.png",
  },
];

export const BANKS: Bank[] = [
  { id: "first-bank", name: "First Bank", code: "011" },
  { id: "eco-bank", name: "Eco Bank", code: "050" },
  { id: "gtb", name: "Guaranty Trust Bank", code: "058" },
  { id: "access-bank", name: "Access Bank", code: "044" },
  { id: "zenith-bank", name: "Zenith Bank", code: "057" },
];
