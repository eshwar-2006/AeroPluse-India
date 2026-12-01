# AeroPulse India

**National Airfare Intelligence & Smart Travel Platform**

AeroPulse India is a full-stack aviation intelligence and travel discovery platform built with React, TypeScript, Tailwind CSS, Vite, Express, and Gemini AI (`@google/genai`).

## Features

- **National Airfare Index (RAFI)**: Real-time airfare index tracking, Laspeyres Index methodology, historical trends, and corridor volatility analysis.
- **Flight Search & Forecasting**: Flight search across Indian and international corridors, AI price forecasting, and live flight status radar.
- **Price Alerts & WhatsApp Cloud**: Automated fare-drop alerts via email and WhatsApp Business Cloud integration.
- **Heritage Temple & Travel Discovery**: Temple Explorer, verified local essentials & stores, Explore India destinations, holiday packages, and airport local mobility (metro express, electric shuttles, prepaid taxis).
- **AeroPulse AI Assistant**: Multimodal travel and airfare assistant powered by `@google/genai`.
- **Reports & Admin Console**: CSV/JSON report exports, airline & airport directories, and data feed pipeline monitoring.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Recharts, Lucide React, Motion
- **Backend**: Express, `tsx`, `dotenv`, `@google/genai`

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   # or
   bun install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env` and fill in your credentials (`GEMINI_API_KEY`, `PORT`, `WHATSAPP_*`, etc.).

3. **Run in development**:
   ```bash
   npm run dev
   ```

4. **Type-check and build for production**:
   ```bash
   npm run lint
   npm run build
   npm start
   ```

## Author & Ownership

- **Owner / Author**: KHATROTH ESHWAR ([@eshwar-2006](https://github.com/eshwar-2006))
- **Email**: [kathrotheeshwar@gmail.com](mailto:kathrotheeshwar@gmail.com)
- **Repository**: [https://github.com/eshwar-2006/AeroPluse-India](https://github.com/eshwar-2006/AeroPluse-India)

## License

This project is licensed under the [MIT License](LICENSE).

