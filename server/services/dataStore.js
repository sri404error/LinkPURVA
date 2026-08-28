import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const serviceDirectory = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.join(serviceDirectory, "..", "data.json");

function load() {
  if (!fs.existsSync(FILE)) {
    fs.writeFileSync(
      FILE,
      JSON.stringify(
        {
          incidents: [],
          supplies: [
            {
              name: "Medicines & Medical Supplies",
              category: "Medical",
              stock: 82,
            },
            {
              name: "Food & Essential Supplies",
              category: "Food",
              stock: 68,
            },
            {
              name: "Emergency Relief Materials",
              category: "Emergency",
              stock: 91,
            },
          ],
        },
        null,
        2
      )
    );
  }

  return JSON.parse(fs.readFileSync(FILE, "utf8"));
}

function save(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

export function getIncidents() {
  return load().incidents;
}

export function addIncident(incident) {
  const data = load();

  const newIncident = {
    id: Date.now(),
    ...incident,
    time: new Date().toISOString(),
    status: "Active",
  };

  data.incidents.unshift(newIncident);
  save(data);

  return newIncident;
}

export function getSupplies() {
  return load().supplies;
}

export function updateSupplyStock(name, stock) {
  const data = load();
  const item = data.supplies.find((supply) => supply.name === name);

  if (item) {
    item.stock = stock;
  }

  save(data);
  return data.supplies;
}