import Layout from "@kobalte/solidbase/default-theme/Layout";
import type { ComponentProps } from "solid-js";
import { Lightbox } from "../components/Lightbox";
import { ProgressPill } from "../components/ProgressPill";
import "./styles";

export default function CustomLayout(props: ComponentProps<typeof Layout>) {
  return (
    <>
      <Layout {...props} />
      <ProgressPill />
      <Lightbox />
    </>
  );
}
