import React, { useState } from "react";
import Card from "./Card.jsx";

export default function CardList() {
    const [cards, setCards] = useState([
        {
            id: 1,
            title: "Beautiful Mountain",
            description: "A scenic view of mountains during sunset.",
            imageUrl: "https://picsum.photos/300/200?random=1",
        },
        {
            id: 2,
            title: "Nature Forest",
            description: "Green trees and peaceful environment.",
            imageUrl: "https://picsum.photos/300/200?random=2",
        },
        {
            id: 3,
            title: "City Lights",
            description: "Night view of modern city buildings.",
            imageUrl: "https://picsum.photos/300/200?random=3",
        },
        {
            id: 4,
            title: "Ocean View",
            description: "Blue ocean and calm waves.",
            imageUrl: "https://picsum.photos/300/200?random=4",
        },
        {
            id: 5,
            title: "Desert",
            description: "Golden sand and clear sky.",
            imageUrl: "https://picsum.photos/300/200?random=5",
        },
        {
            id: 6,
            title: "Sunrise Lake",
            description: "A peaceful sunrise by the lake.",
            imageUrl: "https://images.pexels.com/photos/462030/pexels-photo-462030.jpeg",
        },
        {
            id: 7,
            title: "Elephant Family",
            description: "Elephants walking together in the wild.",
            imageUrl: "https://images.pexels.com/photos/667205/pexels-photo-667205.jpeg",
        },
        {
            id: 8,
            title: "Butterfly on Flower",
            description: "A colorful butterfly resting on a flower.",
            imageUrl: "https://images.pexels.com/photos/462118/pexels-photo-462118.jpeg",
        },
        {
            id: 9,
            title: "Beautiful River",
            description: "A calm flowing river in the forest.",
            imageUrl: "https://images.pexels.com/photos/219972/pexels-photo-219972.jpeg",
        },
        {
            id: 10,
            title: "Wild Horse",
            description: "A strong wild horse running freely.",
            imageUrl: "https://images.pexels.com/photos/1996333/pexels-photo-1996333.jpeg",
        },
        {
            id: 11,
            title: "Snowy Mountains",
            description: "White snowy mountain peaks under the sky.",
            imageUrl: "https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg",
        },
        {
            id: 12,
            title: "Cute Puppy",
            description: "A cute puppy sitting on the grass.",
            imageUrl: "https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg",
        },
    ]);

    return (
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            {cards.map((item) => (
                <Card
                    key={item.id}
                    title={item.title}
                    description={item.description}
                    imageUrl={item.imageUrl}
                />
            ))}
        </div>
    );
}