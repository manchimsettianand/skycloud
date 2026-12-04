import SiteHeader from '@/components/site-header';
import Hero from '@/components/hero';
import About from '@/components/about';
import Technology from '@/components/technology';
import OrbitalInfrastructure from '@/components/orbital-infrastructure';
import Applications from '@/components/applications';
import Sustainability from '@/components/sustainability';
import Roadmap from '@/components/roadmap';
import Leadership from '@/components/leadership';
import Investors from '@/components/investors';
import Contact from '@/components/contact';
import Footer from '@/components/footer';

export default function Home() {
  return <><SiteHeader /><main><Hero /><About /><Technology /><OrbitalInfrastructure /><Applications /><Sustainability /><Roadmap /><Leadership /><Investors /><Contact /></main><Footer /></>;
}
