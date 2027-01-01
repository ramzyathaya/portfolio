import { CaseStudy, caseMetadata, Part, Steps } from "@/components/case/CaseStudy";
import { FailoverTable, PolicyTable } from "@/components/case/NetworkFigures";
import { GitHubIcon } from "@/components/BrandIcons";
import { TopologyDiagram } from "@/components/TopologyDiagram";
import { projects } from "@/data/projects";

const slug = "secure-branch-network";
export const metadata = caseMetadata(slug);
const github = projects.find((p) => p.slug === slug)?.github;

export default function Page() {
  return (
    <CaseStudy slug={slug} visual={<TopologyDiagram />}
      facts={[["Type", "Personal lab project, 2026"], ["Scale", "Three sites, five routers, two providers"], ["Tools", "FRRouting, WireGuard, nftables, Docker"], ["Built with", "AI assistance (Claude Code)"]]}>
      <Part title="What is in the lab">
        <p>The lab is a small company network: a headquarters with staff, server, guest and management VLANs, and two branches with staff and guest VLANs. Encrypted tunnels connect the branches to headquarters over two Internet providers.</p>
        <p className="text-muted">Everything runs in one Docker container, where each router, switch and computer is a Linux network namespace. VLAN tagging, OSPF, WireGuard, NAT and firewall rules are real. The hardware and Internet providers are simulated.</p>
        {github && <div><a className="btn btn-main" href={github}><GitHubIcon size={17} /> View the code on GitHub</a></div>}
      </Part>
      <Part title="The problem: some failures are silent">
        <p>When a cable is cut, a router sees it at once. When a provider stays connected but drops traffic, nothing looks wrong, and OSPF with default timers can need up to 40 seconds to react.</p>
        <p className="font-semibold">How quickly can branch traffic move to the other provider in both cases?</p>
      </Part>
      <Part title="Routing and VPN design">
        <ul className="dash">
          <li>Each branch has a main tunnel over ISP-A and a backup over ISP-B, both using WireGuard</li>
          <li>OSPF runs inside the tunnels and prefers ISP-A by cost: 10 against 100</li>
          <li>BFD sends a packet every 300 ms and declares a neighbor lost after three are missed</li>
          <li>Each tunnel is pinned to one provider, so it cannot move to the other and hide a failure</li>
        </ul>
      </Part>
      <Part title="Access policy: deny by default">
        <p>Traffic that is not listed here is dropped. The headquarters core and each branch router enforce the policy, and they also drop packets whose source address does not belong to their VLAN.</p>
        <PolicyTable />
      </Part>
      <Part title="Testing">
        <Steps items={[
          ["Build the network", "One command creates every router, switch and host, then waits for OSPF to settle."],
          ["Run 19 checks from the hosts", "They cover allowed and blocked traffic, NAT, tunnel encryption, VLAN isolation and protection from the Internet side."],
          ["Break it on purpose", "With the firewall and NAT rules removed, the blocked-traffic, NAT and Internet-side checks failed as they should, except one that needed a separate test."],
          ["Measure failover", "A branch computer pings the headquarters server every 50 ms while ISP-A is broken."],
          ["Repeat on every push", "GitHub Actions rebuilds the network and runs the checks and failover test again."],
        ]} />
      </Part>
      <Part title="Results: about 1 second instead of 35 to 40">
        <FailoverTable />
        <p>With BFD, a silent failure is handled as quickly as a cut link. Without it, the outage depends on when the last OSPF hello message arrived.</p>
        <p className="text-muted">These are lab timings from three runs on one laptop. Real hardware and providers will differ.</p>
      </Part>
      <Part title="Troubleshooting: it passed on my laptop, then failed on GitHub">
        <p>The first run on GitHub stopped while starting the network. GitHub’s servers use Ubuntu 26.04, whose AppArmor security rules limit which files WireGuard and FRRouting may open.</p>
        <p className="text-muted">The lab kept its files in other folders. Moving them to the standard locations fixed the run without turning any security rule off.</p>
      </Part>
      <Part title="Limitations and next steps">
        <ul className="dash">
          <li><span><strong className="font-semibold">Direct Internet access does not survive a silent failure.</strong> The VPN moves to ISP-B, but the default route only reacts when the link goes down. Tracking the provider with probes would fix this.</span></li>
          <li><span><strong className="font-semibold">The headquarters core is a single point of failure.</strong> A second core with VRRP is the next step.</span></li>
          <li><span><strong className="font-semibold">OSPF is not authenticated</strong> between the headquarters routers. Between sites it runs inside WireGuard.</span></li>
          <li><span><strong className="font-semibold">It is a lab.</strong> There is no DNS, DHCP or IPv6, and port 22 is a stand-in service.</span></li>
        </ul>
      </Part>
    </CaseStudy>
  );
}
