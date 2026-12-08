"use client";

import { Network, type NetworkNode } from "./network";

const center: NetworkNode = {
  id: "zane",
  name: "Devon Lane",
  role: "Founder",    
  image: "https://i.pinimg.com/736x/81/d6/b1/81d6b158728f5fc97ca6e0a025fefee0.jpg",
};

const inner: NetworkNode[] = [
  { name: "Morgan", role: "Design", image: "https://i.pinimg.com/736x/ce/31/42/ce3142d7a968fff3aecd0100572a5e8b.jpg" },
  { name: "Taylor", role: "Product", image: "https://i.pinimg.com/736x/79/63/a5/7963a5246188d408b8f28961a0cf2b90.jpg" },
  { name: "Quinn", role: "Frontend", image: "https://i.pinimg.com/736x/8e/c1/f8/8ec1f80db272047cedf4c20263114387.jpg" },
  { name: "Drew", role: "Backend", image: "https://i.pinimg.com/1200x/08/a2/41/08a2413b771b729a9f9df20fa97be52a.jpg" },
  { name: "Blake", role: "Data", image: "https://i.pinimg.com/736x/b0/7b/cc/b07bcc19e5d06dfb888c3263724b8baa.jpg" },
  { name: "Reese", role: "Support", image: "https://i.pinimg.com/736x/12/ec/d9/12ecd918607b1ccb9d46772435bb592f.jpg" },
];

const outer: NetworkNode[] = [
  { name: "Maya", role: "Marketing", image: "https://i.pinimg.com/736x/8c/6d/db/8c6ddb5fe6600fcc4b183cb2ee228eb7.jpg" },
  { name: "Jordan", role: "Sales", image: "https://i.pinimg.com/736x/6f/a3/6a/6fa36aa2c367da06b2a4c8ae1cf9ee02.jpg" },
  { name: "Zara", role: "Legal", image: "https://i.pinimg.com/1200x/c2/4e/27/c24e271f2f992fd7e62e8c1e8d9b3e2f.jpg" },
  { name: "Sam", role: "Finance", image: "https://i.pinimg.com/736x/81/d6/b1/81d6b158728f5fc97ca6e0a025fefee0.jpg" },
  { name: "Riley", role: "QA", image: "https://i.pinimg.com/736x/9f/46/74/9f4674ca9c17330ab419c1b2f5951d9a.jpg" },
  { name: "Casey", role: "DevOps", image: "https://i.pinimg.com/736x/57/3c/80/573c80967c9429d0ed0ce32701f85b70.jpg" },
  { name: "Avery", role: "Security", image: "https://i.pinimg.com/736x/b0/c4/21/b0c421e77cf563962026ade82c90dd5b.jpg" },
  { name: "Jamie", role: "Research", image: "https://i.pinimg.com/1200x/e2/f5/bc/e2f5bc45bd9d07946c9453cfb48747ea.jpg" },
  { name: "Cameron", role: "Content", image: "https://i.pinimg.com/1200x/50/47/d2/5047d259f0d8b3d652b7d3dfa3479139.jpg" },
  { name: "Skyler", role: "Success", image: "https://i.pinimg.com/736x/bb/87/18/bb87180897cb4cb694cd692966a0ab15.jpg" },
];

export default function NetworkView() {
  return (
    <div className="w-full p-4 sm:p-8">
      <Network center={center} rings={[inner, outer]} label="Company team network" />
    </div>
  );
}
