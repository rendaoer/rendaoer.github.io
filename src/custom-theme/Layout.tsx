import Layout from "@kobalte/solidbase/default-theme/Layout";
import type { ComponentProps } from "solid-js";
import { ProgressPill } from "../components/ProgressPill";
import "./custom.css";

export default function CustomLayout(props: ComponentProps<typeof Layout>) {
  return (
    <>
      <Layout {...props} />
      <ProgressPill />
    </>
  );
}
