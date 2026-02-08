# Brent Oil Price Change Point Analysis

10 Academy – Artificial Intelligence Mastery  
**Week 11 Challenge**  
Change Point Analysis and Statistical Modeling of Time Series Data  
Detecting changes and associating causes in time series data  
**Date:** 04 Feb – 10 Feb 2026

## Project Overview

This project analyzes how major **political, economic, and geopolitical events** influence **Brent crude oil prices** over the past decade.

We use **Bayesian change point detection** (implemented with PyMC) to identify structural breaks in the historical Brent oil price time series and try to associate these change points with real-world events such as:

- OPEC production decisions  
- Geopolitical conflicts in oil-producing regions  
- International sanctions  
- Major economic shocks  

The goal is to quantify the impact of these events on oil prices and provide clear, data-driven insights for investors, policymakers, and energy companies.

## Business Context

Acting as a data scientist at **Birhan Energies**, a consultancy specializing in energy sector insights, the analysis aims to help stakeholders:

- Better understand oil market volatility  
- Improve risk management and investment decisions  
- Support policy development for energy security and economic stability  
- Enhance operational planning and cost control for energy companies

## Dataset

- **Source**: Historical daily Brent crude oil spot prices  
- **Period**: May 20, 1987 – September 30, 2022  
- **Fields**:  
  - Date  
  - Price (USD per barrel)

## Main Objectives

1. Identify significant change points in Brent oil prices  
2. Link detected change points to major historical events  
3. Quantify the magnitude and direction of price shifts around these events  
4. Build an interactive dashboard to explore trends, change points, and event impacts

## Technical Approach

- **Exploratory Data Analysis** (trend, stationarity, volatility patterns)  
- **Bayesian Change Point Detection** using PyMC  
- **MCMC sampling** for posterior inference  
- **Visualization** of change points and parameter shifts  
- **Flask** backend API to serve analysis results  
- **React** frontend dashboard with interactive charts and event highlighting

## Learning Focus

- Bayesian inference  
- Markov Chain Monte Carlo (MCMC)  
- Change point modeling  
- Time series analysis  
- Model interpretation and communication  
- Building data products (dashboard)

## Repository Structure (planned)
