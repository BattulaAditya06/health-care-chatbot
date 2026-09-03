const symptomSynonyms =
require("../../ml/datasets/symptomSynonyms.json");

const masterSymptoms =
require("../../ml/datasets/masterSymptoms.json");

function normalizeSymptoms(message = "") {

    const text =
        message.toLowerCase();

    const normalized = new Set();

    // Direct symptom match

    masterSymptoms.forEach(symptom => {

        if (text.includes(symptom.toLowerCase())) {

            normalized.add(symptom);

        }

    });

    // Synonym match

    Object.entries(symptomSynonyms)

        .forEach(([alias, symptom]) => {

            if (

                text.includes(

                    alias.toLowerCase()

                )

            ) {

                normalized.add(symptom);

            }

        });

    return [...normalized];

}

module.exports =
normalizeSymptoms;