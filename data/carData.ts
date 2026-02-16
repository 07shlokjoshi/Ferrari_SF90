export const carData = {
    frameCount: 181,
    images: {
        // Generate path based on index (1-based), padding with zeros to 3 digits
        getPath: (index: number) => {
            const paddedIndex = String(index).padStart(3, "0");
            return `/frames/ezgif-frame-${paddedIndex}.jpg`;
        },
    },
    hero: {
        title: "Ferrari SF90 Stradale",
        price: "€430,000",
        cta: "Inquire Now",
    },
    design: {
        title: "Design",
        text: "Aerodynamic Hybrid Hypercar Sculpture. The SF90 Stradale is the first series production Ferrari to feature PHEV (Plug-in Hybrid Electric Vehicle) architecture.",
    },
    powertrain: {
        title: "Powertrain",
        specs: [
            { label: "Engine", value: "Twin-Turbo V8 + 3 Electric Motors" },
            { label: "Power", value: "1000 cv (986 HP)" },
            { label: "0-100 km/h", value: "2.5 s" },
            { label: "Top Speed", value: "340 km/h" },
        ],
    },
};
