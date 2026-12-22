import { HOME_VARIANT } from '../config'
import HomeV1 from './home/HomeV1'
import HomeV2 from './home/HomeV2'
import HomeV3 from './home/HomeV3'

// Home page designs. Pick one with HOME_VARIANT in src/config.js
const VARIANTS = {
  1: HomeV1,
  2: HomeV2,
  3: HomeV3,
}

export default function Home() {
  const Variant = VARIANTS[HOME_VARIANT] ?? HomeV1
  return <Variant />
}
