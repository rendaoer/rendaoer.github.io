{
  description = "手绘启蒙 · 8 周手绘课（SolidJS 2 + SolidBase）";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs =
    { self, nixpkgs }:
    let
      systems = [
        "x86_64-linux"
        "aarch64-linux"
        "x86_64-darwin"
        "aarch64-darwin"
      ];
      forAllSystems = f: nixpkgs.lib.genAttrs systems (system: f (import nixpkgs { inherit system; }));
    in
    {
      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell {
          packages = [
            pkgs.nodejs_22
            pkgs.pnpm_11
          ];

          shellHook = ''
            echo ""
            echo "  手绘启蒙 · Nix dev shell"
            echo "  Node $(node --version) / pnpm $(pnpm --version)"
            echo ""
            if [ ! -d node_modules ]; then
              echo "  首次运行：pnpm install"
              echo "  启动开发：pnpm dev"
              echo ""
            fi
          '';
        };
      });

      formatter = forAllSystems (pkgs: pkgs.nixfmt-rfc-style);
    };
}
