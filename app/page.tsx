"use client"

import { useState, useEffect } from "react"
import { AccessGate } from "@/components/access-gate"
// import { Envelope } from "@/components/envelope"
import { InvitationViewer } from "@/components/invitation-viewer"

// Guest list for URL parameter validation
const GUEST_LIST = [
  "elizabeth",
  "Elizabeth Bozzardi-Jones",

  "julian",
  "Julian Bozzardi",

  "jessica",
  "Jessica Lloyd-Jones",

  "tim",
  "Tim Brooker",

  "david",
  "David Lloyd-Jones",

  "jeanie",
  "Jeanie Lloyd-Jones",

  "maya",
  "Maya Kember",

  "tanya",
  "Tanya Ferreira",

  "paulo",
  "Paulo Rodrigues",

  "victor",
  "Victor Ferreira",

  "louisa",
  "Louisa Ferreira",

  "katie",
  "Katie Gibbs",

  "paul",
  "Paul Belton",

  "sienna",
  "Sienna Gibbs",

  "emma",
  "Emma Evans",

  "emma lowrey",
  "Emma Lowrey",

  "shaun",
  "Shaun Brachman",

  "gage",
  "Gage Pendergast",

  "leah",
  "Leah Fraser",

  "kathleen",
  "Kathleen Davis",

  "sean",
  "Sean Davis",

  "sophie",
  "Sophie Weiss",

  "rebecca",
  "Rebecca Ross",

  "raymond",
  "Raymond Agholor",

  "hayley",
  "Hayley Anne-Buck",

  "mark",
  "Mark Rouse",

  "alaaeldeen",
  "Alaaeldeen Ali",

  "clarisse",
  "Clarisse Tenchavez-Ali",

  "lawrence",
  "Lawrence Cooper",

  "paris",
  "Paris Adams",

  "giorgio",
  "Giorgio Santaniello",

  "hiromi",
  "Hiromi Santaniello",

  "niccolo",
  "Niccolo D`Antoni",

  "chiara",
  "Chiara Rossi",

  "adrian",
  "Adrian Bozzardi",

  "luc",
  "Luc Valet",

  "charlotte",
  "Charlotte Chauvet",

  "arnold",
  "Arnold Muller",

  "steven",
  "Steven Ferreira",

  "gemma",
  "Gemma Gilbert",

  "edson",
  "Edson",

  "pat",
  "Pat Lowrey",

  "debbie",
  "Debbie Lowrey",

  "patrick",
  "Patrick Lowrey",

  "alison",
  "Alison Smith",

  "caryl",
  "Caryl Lowrey",

  "ciara",
  "Ciara Lowrey",

  "freddie",
  "Freddie Ashdown",

  "bernie",
  "Bernie Richards",

  "ashley",
  "Ashley Richards",

  "melissa",
  "Melissa Hart",

  "james",
  "James Hart",

  "elayne",
  "Elayne Feerick",

  "ronnie",
  "Ronnie Feerick",

  "dj",
  "DJ Feerick",

  "alanna",
  "Alanna Feerick",

  "allison",
  "Allison Crome",

  "sophie boarer",
  "Sophie Boarer",

  "dan",
  "Dan Boarer",

  "luna",
  "Luna Karimine Bozzardi-Jones",

  "emily",
  "Emily Ferreira Rodrigues",

  "aiden",
  "Aiden Ferreira Rodrigues",

  "alex",
  "Alex Ferreira Rodrigues",

  "ryan",
  "Ryan Ferreira Rodrigues",

  "zakaria",
  "Zakaria Tenchavez-Ali",

  "noah",
  "Noah Ross",

  "luena",
  "Luena Lurdes",

  "luiza",
  "Luiza Lurdes",

  "maria",
  "Maria Lurdes",

  "luzia",
  "Luzia Lurdes",

  "fae",
  "Fae Crome",

  "amelie",
  "Amelie Boarer",

  "penny",
  "Penny Boarer",

  "keeley",
  "Keeley Hart",
]

function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}

function findGuest(name: string): string | null {
  const normalizedInput = normalizeName(name)
  return GUEST_LIST.find(guest => normalizeName(guest) === normalizedInput) || null
}

type Stage = "gate" | "invitation"

export default function InvitationPage() {
  const [stage, setStage] = useState<Stage>("gate")
  const [guestName, setGuestName] = useState("")
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Check for access token in URL (optional secret link feature)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const token = params.get("invite")
    const name = params.get("name")
    
    // If valid invite token and valid guest name, skip the gate
    if (token && name) {
      const matchedGuest = findGuest(decodeURIComponent(name))
      if (matchedGuest) {
        setGuestName(matchedGuest)
      }
    } else if (token) {
      // Token without name - still go to envelope but show gate for name entry
      // This allows sharing a generic link
    }
  }, [])

  const handleEnterGate = (name: string) => {
    setGuestName(name)
    setIsTransitioning(true)
    setTimeout(() => {
      setStage("invitation") 
      setIsTransitioning(false)
    }, 600)
  }

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      {/* Ambient light spots */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Top center spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gold/5 rounded-full blur-[100px]" />
        {/* Bottom left warm glow */}
        <div className="absolute bottom-0 left-0 -translate-x-1/3 translate-y-1/3 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[80px]" />
        {/* Bottom right warm glow */}
        <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[80px]" />
        {/* Center ambient */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/3 rounded-full blur-[120px]" />
      </div>

      {/* Subtle particle/star effect */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 bg-gold/30 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `sparkle ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div 
        className={`relative z-10 transition-opacity duration-500 ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        {stage === "gate" && (
          <AccessGate onEnter={handleEnterGate} />
        )}

        {stage === "invitation" && (
          <div className="min-h-screen flex items-center justify-center p-2 sm:p-4 md:p-6 py-6 sm:py-8">
            <InvitationViewer guestName={guestName} />
          </div>
        )}
      </div>
    </main>
  )
}
