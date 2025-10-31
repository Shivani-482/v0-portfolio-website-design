"use client"

import Navigation from "./navigation"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <>
      <Navigation />
      <section
        id="home"
        className="relative min-h-screen bg-background flex items-center justify-center pt-20 overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-20 animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="flex flex-col items-center justify-center text-center space-y-8">
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 text-primary backdrop-blur-md transition-all duration-700 ${
                isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
            >
              <span className="flex gap-1">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                <span
                  className="w-2 h-2 bg-primary rounded-full animate-pulse"
                  style={{ animationDelay: "0.2s" }}
                ></span>
                <span
                  className="w-2 h-2 bg-primary rounded-full animate-pulse"
                  style={{ animationDelay: "0.4s" }}
                ></span>
              </span>
              <span className="text-sm font-medium">Available for opportunities</span>
            </div>

            <div
              className={`space-y-6 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-foreground text-balance leading-tight">
                Software Engineer{" "}
                <span className="relative inline-block">
                  <span className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent blur-lg opacity-50 animate-pulse"></span>
                  <span className="relative bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    &
                  </span>
                </span>{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Designer</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed font-light">
                I craft beautiful, functional digital experiences using modern technologies like React, TypeScript, and
                AI/ML solutions.
              </p>
            </div>

            <div
              className={`flex flex-col sm:flex-row gap-4 justify-center pt-8 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "200ms" }}
            >
              <Link
                href="#portfolio"
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-semibold overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 hover:-translate-y-1"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative flex items-center gap-2">
                  View My Work
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link
                href="#contact"
                className="relative inline-flex items-center justify-center px-8 py-4 bg-secondary/50 text-foreground border border-primary/30 rounded-xl font-semibold backdrop-blur-md hover:bg-secondary/80 hover:border-primary/60 transition-all duration-300 hover:-translate-y-1 group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative">Get In Touch</span>
              </Link>
            </div>

            <div
              className={`pt-16 transition-all duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}
              style={{ transitionDelay: "400ms" }}
            >
              <div className="flex flex-col items-center gap-3">
                <p className="text-xs text-muted-foreground uppercase tracking-widest">Scroll to explore</p>
                <div className="relative h-8 w-5 border border-primary/40 rounded-full flex items-start justify-center pt-2 group cursor-pointer">
                  <div className="w-1 h-2 bg-primary rounded-full animate-bounce group-hover:bg-accent transition-colors"></div>
                  <div className="absolute inset-0 border border-primary/20 rounded-full group-hover:border-primary/40 transition-colors"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
