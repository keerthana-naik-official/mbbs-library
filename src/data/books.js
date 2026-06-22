import { pharmacology } from "./books/pharmacology";

import { pathology } from "./books/pathology";

import { microbiology } from "./books/microbiology";



export const books = [


  // ==========================
  // PHARMACOLOGY
  // ==========================

  {

    ...pharmacology,


    icon: "💊",

    color: "#2563eb"

  },





  // ==========================
  // PATHOLOGY
  // ==========================


  {

    ...pathology,


    icon: "🔬",

    color: "#dc2626"

  },






  // ==========================
  // MICROBIOLOGY
  // ==========================


  {

    ...microbiology,


    icon: "🦠",

    color: "#059669"

  }



];