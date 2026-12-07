import Image from 'next/image';

export default function HeroArt() {
  return (
    <figure className="art">
<Image src="/NurseTunza.jpeg" alt="A nurse caring for a patient at home" width={960} height={680} priority style={{ width: '100%', height: 'auto', borderRadius: 16 }} />
      <figcaption className="badge">Licensed nurses, at home</figcaption>
    </figure>
  );
}