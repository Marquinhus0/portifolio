import Hero from "@/components/Hero";
import HomeSelectedWorkSection from "@/components/HomeSelectedWorkSection";
import HomeProcess from "@/components/HomeProcess";
import HomeJourney from "@/components/HomeJourney";
import ContactBlock from "@/components/ContactBlock";

export default function Home() {
  return (
    <div>
      {/* Hero: posicionamento + fatos reais da trajetória */}
      <Hero />

      {/* 01 Projetos: 4 cases em destaque (real primeiro) + explorações */}
      <HomeSelectedWorkSection />

      {/* 02 Processo: 4 etapas, do campo à entrega */}
      <HomeProcess />

      {/* 03 Trajetória: experiência + caixa de ferramentas */}
      <HomeJourney />

      {/* 04 Contato */}
      <ContactBlock />
    </div>
  );
}
