import { CaseStudy, caseMetadata, Part, Steps, Terms } from "@/components/case/CaseStudy";
import { FailoverTable, PolicyTable, TopologyDiagram } from "@/components/case/Figures";
import { FailoverEvidence } from "@/components/Evidence";

const slug = "secure-branch-network";
export const metadata = caseMetadata(slug);

export default function Page() {
  return (
    <CaseStudy slug={slug} facts={[["Type", "Personal lab project, 2026"], ["Size", "Three sites, five routers, two providers"], ["Tools", "FRRouting, WireGuard, nftables, Docker"]]}>
      <Part title="Why I tested silent failures">
        <p>When a cable is cut, the router notices at once. When a provider stays connected but drops the traffic, the link still looks healthy. With default timers, OSPF can take up to 40 seconds to react.</p>
        <p>I wanted to know how quickly a branch office could move to its second provider in both cases.</p>
      </Part>
      <Part title="Two tunnels from every branch">
        <p>The lab is a small company: a headquarters with staff, server, guest and management VLANs, and two branches with staff and guest VLANs. Each branch has a WireGuard tunnel through provider A and a backup through provider B.</p>
        <TopologyDiagram />
        <Terms items={[
          ["OSPF", "Picks the path. It runs inside the tunnels and prefers provider A by cost, 10 against 100."],
          ["BFD", "Watches the path. It sends a packet every 300 ms and declares a neighbor lost after three are missed."],
          ["Pinned tunnels", "Each tunnel is tied to one provider, so it cannot drift to the other provider and hide a failure."],
        ]} />
      </Part>
      <Part title="Who can reach what">
        <p>The headquarters core and both branch routers enforce these rules and drop everything else. They also drop packets whose source address does not belong to their VLAN.</p>
        <PolicyTable />
      </Part>
      <Part title="How I tested it">
        <Steps items={[
          ["Build everything with one command", "It creates each router, switch and computer as a Linux network namespace inside one Docker container, then waits for OSPF to settle."],
          ["Run 19 checks", "They cover allowed and blocked traffic, NAT, tunnel encryption, VLAN isolation and protection from the Internet side."],
          ["Remove the protection on purpose", "Without the firewall and NAT rules, the checks for them failed as they should, except one that needed a separate test."],
          ["Break provider A", "A branch computer pings the headquarters server every 50 ms while the provider fails."],
          ["Repeat on every push", "GitHub Actions rebuilds the network and runs the checks and the failover test again."],
        ]} />
      </Part>
      <Part title="Recovery time with and without BFD">
        <FailoverEvidence />
        <FailoverTable />
        <p>With BFD, a silent failure is handled about as fast as a cut link. Without it, the gap was 35 to 40 seconds. Its length depends on when the last OSPF hello arrived.</p>
      </Part>
      <Part title="The first run on GitHub failed">
        <p>It had passed on my laptop. On GitHub it stopped while the network was starting. Its servers use Ubuntu 26.04, whose AppArmor rules limit which files WireGuard and FRRouting may open, and the lab kept its files elsewhere.</p>
        <p>Moving them to the standard folders fixed the run without turning off any security rule.</p>
      </Part>
      <Part title="Limits and next steps">
        <Terms items={[
          ["Direct Internet access", "It does not survive a silent failure. The VPN moves to provider B, but the default route reacts only when the link goes down. Probing the provider would fix this."],
          ["One headquarters core", "It is a single point of failure. A second core with VRRP is the next step."],
          ["OSPF authentication", "There is none between the headquarters routers. Between sites, OSPF runs inside WireGuard."],
          ["Simulated hardware", "The timings come from three runs on one laptop with simulated hardware and providers. There is no DNS, DHCP or IPv6, and port 22 is a stand-in service."],
        ]} />
      </Part>
    </CaseStudy>
  );
}
