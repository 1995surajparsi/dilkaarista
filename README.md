# Dil Kaa Rista — Official Web Showcase, Privacy Policy & Admin Portal

A modern Next.js 16 application showcasing the **Dil Kaa Rista** matrimonial mobile app with dedicated Assam & Northeast first-preference matchmaking, legally vetted Privacy Policy & Terms, and a secure hardcoded administrative control panel.

---

## 🌟 Features Included

1. **App Showcase Landing Page (`/`)**:
   - High-converting hero section with interactive 3D smartphone device mockup.
   - Pinned Assam & Northeast first-preference highlights (35 Assam districts 1-tap quick pick, community selectors, Assam-cultured bio generator).
   - Core value pillars: 100% Mobile OTP Verification, Photo Privacy & Blur Lock, Instant Chat with offline caching, Kundli matching.
   - Real-time statistics counter (10,000+ Verified Singles, 35/35 Assam districts).
   - Direct APK download button linking directly to `/dil-kaa-rista.apk` (`v1.0.0`, ~75.9 MB).
   - Step-by-step Android installation guide and FAQ accordion.

2. **Official Privacy Policy (`/privacy-policy`)**:
   - Compliant with Indian Information Technology Act, 2000 & SPDI Rules.
   - Detailed candidate data protection clauses, photo privacy controls (Public, Blurred, Accepted Matches Only), phone number privacy safeguards, account deletion instructions, and designated Grievance Officer details.

3. **Terms of Service & Matrimonial Code (`/terms`)**:
   - Age eligibility criteria (18+ females, 21+ males), legal marital status guidelines, anti-dowry compliance under the Dowry Prohibition Act 1961, and member code of conduct.

4. **Hardcoded Administrative Control Console (`/admin/login` & `/admin/dashboard`)**:
   - **Hardcoded Administrator Credentials**:
     - **Email**: `admin@dilkaarista.com`
     - **Passkey**: `DilKaaRista@Admin2026`
   - **Operational Capabilities**:
     - Real-time Candidate Directory search by Name, Phone, Email, District, or Community.
     - 1-Click "Toggle Verified Badge" on any candidate profile.
     - KYC & Photo Review Queue: 1-click "Approve" or "Decline" photo submissions.
     - Assam regional demographics analytics across districts and communities.
     - APK Release Manager with direct download link, file size verification, and release notes.
     - Abuse & Safety Reports moderation queue.

---

## 🚀 Getting Started

### 1. Development Server
Run the local dev server on `http://localhost:3000`:
```bash
npm run dev
```

### 2. Production Build
Verify or build optimized production bundles:
```bash
npm run build
npm run start
```

---

## 📂 Project Architecture

```
d:\Dil Kaa Rista\website\
├── public\
│   ├── dil-kaa-rista.apk    # Live downloadable Android APK (v1.0.0, 75.9 MB)
│   └── logo.jpeg            # Dil Kaa Rista Brand Icon
├── src\
│   ├── app\
│   │   ├── admin\
│   │   │   ├── dashboard\   # Admin Operations & KYC Approval Hub
│   │   │   ├── login\       # Secure Admin Login Gateway
│   │   │   └── page.tsx     # Smart Auth Router
│   │   ├── privacy-policy\  # Legal Privacy Policy Page
│   │   ├── terms\           # Terms & Matrimonial Code of Conduct
│   │   ├── layout.tsx       # Root Layout & Metadata
│   │   └── page.tsx         # App Showcase Landing Page
│   ├── components\
│   │   ├── Navbar.tsx       # Navigation Header with APK Download CTA
│   │   └── Footer.tsx       # Footer with Regional Hub & Grievance Info
│   └── data\
│       └── mockAdminData.ts # Hardcoded Admin Credentials & Candidate Records
```
