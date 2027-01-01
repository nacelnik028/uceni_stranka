/* Otázky do denního kvízu: úlohy z webu (data/) z IT předmětů, kde se vybírá jedna z možností. */
import './okno.mjs';
import '../../data/exercises.js';
import '../../data/cislicova_technika_exercises.js';
import '../../data/hardware_exercises.js';
import '../../data/kyberneticka_bezpecnost_exercises.js';
import '../../data/network_exercises.js';
import '../../data/operacni_systemy_exercises.js';
import '../../data/osy_2_rocnik_exercises.js';
import '../../data/pgr_letak_exercises.js';
import '../../data/pocitacova_grafika_exercises.js';
import '../../data/programovani_specifikace_exercises.js';
import '../../data/site_2_rocnik_exercises.js';
import '../../data/vwa_2_rocnik_exercises.js';
import '../../data/zdb_sql_server_exercises.js';

/* v tomhle pořadí se předměty den po dni střídají */
const SUBJECTS = ['Počítačové sítě', 'Hardware', 'Vývoj webových aplikací', 'Operační systémy', 'Databáze', 'Kybernetická bezpečnost', 'Programování', 'Počítačová grafika', 'Číslicová technika'];
const MAX_CHOICES = 5; // tolik tlačítek se vejde do řádku

const exercises = Object.values(globalThis.window).flat();
delete globalThis.window;

const usable = ({ type, choices, image }) => ['choice', 'scenario'].includes(type) && !image && choices.length <= MAX_CHOICES;

/* předmět → [{ id, subject, scenario, text, choices, answer, why }] */
export const QUESTIONS = new Map(SUBJECTS.map(subject => [subject, exercises
  .filter(exercise => exercise.subject === subject && usable(exercise))
  .map(({ id, scenario, question, choices, answer, solution }) => ({ id, subject, scenario, text: question, choices, answer, why: solution }))]));
