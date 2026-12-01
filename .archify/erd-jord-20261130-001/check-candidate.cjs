const fs = require("fs");
const Ajv = require("./dist/ajv.js");

function scanRequiredProperties(schema, path, required = new Set()) {
  if (!schema) return required;
  const nextPath = path + "/";
  if (Array.isArray(schema)) {
    schema.forEach((item) => scanRequiredProperties(item, nextPath, required));
  } else if (typeof schema === "object") {
    if (schema.$ref) {
      // ref patterns we won't expand here
    }
    if (Array.isArray(schema.properties)) {
      schema.properties.forEach((prop, idx) => {
        if (prop && typeof prop === "object") scanRequiredProperties(prop, nextPath + idx, required);
      });
    } else if (schema.properties) {
      Object.keys(schema.properties).forEach((key) => {
        const p = schema.properties[key];
        if (p && typeof p === "object") scanRequiredProperties(p, nextPath + encodeURIComponent(key), required);
      });
    }
    if (Array.isArray(schema.required)) schema.required.forEach((r) => required.add(r));
    if (Array.isArray(schema.allOf)) schema.allOf.forEach((a) => scanRequiredProperties(a, nextPath, required));
    if (Array.isArray(schema.oneOf)) schema.oneOf.forEach((a) => scanRequiredProperties(a, nextPath, required));
    if (Array.isArray(schema.anyOf)) schema.anyOf.forEach((a) => scanRequiredProperties(a, nextPath, required));
    if (Array.isArray(schema.if)) scanRequiredProperties(schema.if[0], nextPath, required);
    if (Array.isArray(schema.then)) scanRequiredProperties(schema.then[0], nextPath, required);
    if (Array.isArray(schema.else)) scanRequiredProperties(schema.else[0], nextPath, required);
  }
  return required;
}

const erd = JSON.parse(fs.readFileSync("erd.schema.json", "utf-8"));
const entityProps = erd.properties.entities.items.properties || {};
const attrsProps = (entityProps.attributes && entityProps.attributes.items && entityProps.attributes.items.properties) || {};
console.log("entity.required");
(entityProps.required || []).forEach((r) => console.log(" " + r));
console.log("attribute.required");
((attrsProps.required) || []).forEach((r) => console.log(" " + r));
console.log("entity properties:", Object.keys(entityProps));
console.log("attribute properties:", Object.keys(attrsProps));
console.log("relationship required:", JSON.stringify((erd.properties.relationships.items.properties.required||[])));
console.log("relationship properties:", JSON.stringify(Object.keys(erd.properties.relationships.items.properties)));
