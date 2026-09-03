const normalizeSymptoms =
require("../engine/symptomNormalizer");

function analyzeMedicalInput(message) {

    const symptoms =

        normalizeSymptoms(message);

    return {

        normalizedSymptoms:

            symptoms

    };

}

module.exports =

analyzeMedicalInput;