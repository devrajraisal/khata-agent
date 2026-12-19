<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:071126,100:40BAEE&height=180&section=header&text=Khata%20Agent&fontSize=48&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=AI-assisted%20bookkeeping%20for%20paper-khata%20shops&descSize=17&descAlignY=60" alt="Khata Agent banner" width="100%"/>

[![Live demo](https://img.shields.io/badge/Live%20demo-khata--agent--demo.vercel.app-40BAEE?style=for-the-badge&logo=vercel&logoColor=white)](https://khata-agent-demo.vercel.app)
![React](https://img.shields.io/badge/React-20232a?style=for-the-badge&logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
[![CI](https://github.com/devrajraisal/khata-agent/actions/workflows/ci.yml/badge.svg)](https://github.com/devrajraisal/khata-agent/actions/workflows/ci.yml)

</div>

# Khata Agent

An AI-assisted bookkeeping helper for small shopkeepers who run their business on a paper khata (ledger).

**Live demo:** https://khata-agent-demo.vercel.app

## The problem

In small shops across Pakistan, credit sales live in a paper notebook. At the end of the day nobody is fully sure who owes what, which payments are pending, and who needs a follow-up. Money is rarely stolen. It is forgotten.

## What it does

- **Dashboard:** today's sales, pending amounts and follow-ups at a glance.
- **Customers:** every customer's balance and history in one place.
- **Orders:** record credit and cash orders against a customer.
- **Follow-ups:** a ranked list of who to contact first, based on amount and time pending.
- **Agent:** drafts a polite follow-up message for each pending customer, ready to send on WhatsApp.

## Stack

React, TypeScript, Vite, Zustand. The demo runs fully in the browser with sample data, so any shopkeeper can try it without signing up.

## Run locally

```bash
npm install
npm run dev
```

## About

Built by [Devraj Raisal](https://github.com/devrajraisal), final-year software engineering student at MUET SZAB Campus Khairpur, as part of Orbixedge's work for small businesses. The bigger sibling is [Orbixedge CRM](https://orbixedge-crm.vercel.app), a live customer and order manager for credit-based shops.
