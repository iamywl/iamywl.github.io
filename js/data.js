var resumeData = {
    profile: {
        name: "iamywl",
        headline: "Kernel eBPF Security · SRE Failure Drills & PITR · Multi-Cluster K8s",
        status: "Kernel Security · SRE Failure Drills · Multi-Cluster K8s",
        keyword: "ebpf_NSR · infra-failure-drill · DEVOPS (3 Pinned Architectures)",
        title: "Infrastructure & Security Architect",
        github: "iamywl",
        summary: "Linux 커널 eBPF 기반 침해 탐지부터 KVM 장애 주입·PITR 복구 훈련, 3-Cluster Kubernetes 및 고동시성 MSA 플랫폼까지 실측 데이터와 트러블슈팅 기록으로 증명합니다.",
        fullIntro: `
        "구성했다"에서 멈추지 않고 직접 고장 내고 부하를 걸어 측정한 수치와 트러블슈팅 기록만을 남깁니다. Linux 커널 eBPF/BCC로 시스템 콜 특징을 추출해 ptrace 대비 낮은 오버헤드(< 1.8% CPU)와 99% F1-Score로 Race Condition·Heap Spray 공격을 탐지하는 ebpf_NSR을 구현했습니다.
        KVM/libvirt·Terraform·Ansible 기반 6-VM 환경에서 Patroni + etcd 3노드 HA, WAL-G zstd PITR, Ceph RGW, VictoriaMetrics·OpenSearch 관측, 무중단 롤링 패치를 9단계로 검증한 infra-failure-drill을 통해 손실 0건 복구와 17건의 트러블슈팅을 축적했습니다.
        현재는 Apple Silicon Tart VM 3-Cluster Kubernetes(v1.35.11, Cilium eBPF) 위에 CloudNativePG·Redis Sentinel·Kafka KRaft 데이터 HA와 7개 티켓팅 MSA를 구축해 Gate 0~2(E2E 스모크 38/38, 재고 경합 초과판매 0, 복식부기 대사 차이 0)를 검증했으며, DEVOPS 통합 플랫폼의 DevSecOps·5-Pillar 관측·Chaos 엔지니어링을 이어가고 있습니다.`
    },

    stats: [
        { value: "3 Pinned", label: "핵심 아키텍처 (Kernel · SRE · DevOps)" },
        { value: "0 Loss", label: "PITR · Patroni HA · 재고 경합 초과판매" },
        { value: "99% F1", label: "eBPF + ML 커널 런타임 탐지" },
        { value: "37 Logs", label: "실측 트러블슈팅 (Drill 17 · DevOps 20)" }
    ],

    techBento: [
        {
            category: "Kernel Security & Systems",
            roleDescription: "커널 시스템 콜 트레이싱 및 ML 기반 런타임 공격 탐지·보안 하드닝",
            icon: "fas fa-microchip",
            badgeColor: "emerald",
            items: [
                { name: "Linux Kernel", context: "sys_enter / kprobe 커널 트레이싱", tag: "Kernel" },
                { name: "eBPF (BCC)", context: "스레드별 syscall 궤적·유사도 추출", tag: "Core" },
                { name: "C / Python", context: "커널 프로브 C 코드 및 ML 추론 파이프라인", tag: "Systems" },
                { name: "XGBoost / AdaBoost", context: "Race Condition·Heap Spray 분류 (99% F1)", tag: "ML" },
                { name: "auditd / Hardening", context: "커널 감사 규칙 및 설정 드리프트 점검", tag: "Security" }
            ]
        },
        {
            category: "Virtualization & Cloud Native",
            roleDescription: "KVM/Tart VM 멀티노드 가상화 및 Cilium 기반 쿠버네티스 인프라",
            icon: "fas fa-cloud",
            badgeColor: "cyan",
            items: [
                { name: "KVM + libvirt", context: "호스트 6-VM 격리 네트워크·장애 주입", tag: "Virt" },
                { name: "Tart VM (ARM64)", context: "platform·dev·prod 3-Cluster (9노드)", tag: "Virt" },
                { name: "Kubernetes v1.35", context: "kubeadm 부트스트랩 및 워크로드 오케스트레이션", tag: "K8s" },
                { name: "Cilium eBPF CNI", context: "kube-proxy 대체 eBPF 데이터플레인", tag: "Network" },
                { name: "Terraform / Ansible", context: "선언적 VM 프로비저닝 및 멱등성 구성 관리", tag: "IaC" }
            ]
        },
        {
            category: "Data HA, Backup & Resilience",
            roleDescription: "무손실 시점 복구(PITR), 고가용성 쿼럼 복제 및 오브젝트 스토리지",
            icon: "fas fa-database",
            badgeColor: "violet",
            items: [
                { name: "PostgreSQL 16 / Patroni", context: "etcd 3노드 기반 자동 페일오버·스위치오버", tag: "HA" },
                { name: "CloudNativePG", context: "K8s 3-인스턴스 동기 쿼럼 복제 (지연 0 B)", tag: "K8s DB" },
                { name: "WAL-G / Restic", context: "zstd PITR 시점 복구 및 /etc 설정 스냅샷", tag: "Backup" },
                { name: "Ceph RGW / SeaweedFS", context: "S3 호환 백업 저장소 및 키 교체 검증", tag: "Storage" },
                { name: "Redis Sentinel / Kafka", context: "1M·2R·3S 캐시/락 & KRaft 3-브로커 HA", tag: "Messaging" }
            ]
        },
        {
            category: "Observability, MSA & DevSecOps",
            roleDescription: "실시간 메트릭·로그 알람 튜닝 및 고동시성 트랜잭션 MSA 검증",
            icon: "fas fa-chart-line",
            badgeColor: "amber",
            items: [
                { name: "VictoriaMetrics / vmalert", context: "알림 규칙 최적화 (12건 → 6건, 누락 0건)", tag: "Metrics" },
                { name: "OpenSearch / Fluent Bit", context: "시스템·애플리케이션 로그 수집 및 감사 추적", tag: "Logging" },
                { name: "Prometheus / Grafana", context: "클러스터·데이터 계층 실시간 관제 대시보드", tag: "Telemetry" },
                { name: "Spring Boot 3 (7 MSA)", context: "CQRS·Lua 원자 차감·Outbox·복식부기 원장", tag: "MSA" },
                { name: "Trivy / Rolling Patch", context: "취약점 게이팅 및 드레인 선행 무중단 패치", tag: "SecOps" }
            ]
        }
    ],

    projects: [
        {
            title: "ebpf_NSR · eBPF & ML Kernel Runtime Defense",
            domain: "Kernel Security",
            role: "Pinned #1 · eBPF & ML Intrusion Detection",
            period: "Kernel Tracing & ML Defense",
            badge: "Kernel Security",
            headline: "eBPF/BCC 기반 커널 시스템 콜 트레이싱과 머신러닝(AdaBoost·XGBoost)을 결합한 Race Condition 및 Heap Spray 탐지 엔진",
            terminalSnippet: `// BCC kprobe/sys_enter per-thread syscall telemetry
struct thread_syscall_info {
    u64 syscall_count;   u64 syscall_vel;
    u64 syscall_argument_similar;  u64 syscall_kind_similar;
    u64 prev_args[6];    u64 syscall_number;
};
// Result: F1-Score 99% | CPU Overhead < 1.8% | Hook Latency < 1.2μs`,
            problem: "Ptrace/strace 기반 유저스페이스 침입 탐지는 빈번한 컨텍스트 스위칭으로 15% 이상의 CPU 오버헤드를 유발하며, 찰나의 타이밍을 노리는 커널 Race Condition 및 Heap Spray 공격을 낮은 부하로 실시간 포착하기 어려웠습니다.",
            points: [
                "BCC(eBPF)로 sys_enter 및 kprobe 훅을 부착해 스레드별 시스템 콜 호출 빈도·속도·인자 유사도(`thread_syscall_info`)를 커널 레벨에서 집계",
                "Race Condition 및 Heap Spray 공격 시나리오 데이터를 수집·라벨링하여 AdaBoost 및 XGBoost 분류 모델 학습·검증",
                "Ptrace 대비 현저히 낮은 런타임 부하(CPU 오버헤드 < 1.8%, 훅 지연 < 1.2μs)로 F1-Score 99% 탐지 성능 달성",
                "커널 트레이싱 로그 기반 컨테이너 보안 강화 연구로 학술대회 우수논문상 수상"
            ],
            metrics: [
                { label: "F1-Score", value: "99%" },
                { label: "CPU Overhead", value: "< 1.8%" },
                { label: "Hook Latency", value: "< 1.2μs" },
                { label: "Attack Vectors", value: "Race / Heap" }
            ],
            link: "https://github.com/iamywl/ebpf_NSR"
        },
        {
            title: "infra-failure-drill · KVM SRE Failure Injection & PITR/HA",
            domain: "SRE & Resilience",
            role: "Pinned #2 · Stages 1–9 Verified",
            period: "Terraform · Ansible · Patroni · WAL-G",
            badge: "SRE & Resilience",
            headline: "KVM 6-VM 서비스 위에 장애를 직접 주입해 복구 검증(PITR)·알림 튜닝·드리프트 탐지·무중단 롤링 패치를 실측으로 증명한 SRE 훈련 프로젝트",
            terminalSnippet: `$ make smoke && make check && make drift && make restore-verify
[DRILL-3] Isolated WAL-G PITR restore verify: 11/11 PASS (7.8~12.9s writable)
[DRILL-7] Rolling patch (drain first): 0 / 2,409 failures (vs 58/945 uncoordinated)
[DRILL-9] 5GB (26M rows) accidental-delete PITR: 0 loss (32.6s) | Patroni switchover: 0 loss (2.9s)`,
            problem: "인프라를 단순히 '구성했다'는 사실만으로는 실제 장애(디스크 유실, 오기입 복구, 복원 중 S3 단절, 암호화 키 교체, 설정 드리프트, 무작정 재부팅)에서 데이터가 지켜지는지 보장할 수 없습니다.",
            points: [
                "Terraform(`dmacvicar/libvirt`) + cloud-init + Ansible로 HAProxy → Nginx → Flask → Patroni/PostgreSQL 16 + etcd 3대 + Ceph RGW + VictoriaMetrics/OpenSearch 6-VM 스택 자동화",
                "격리 VM 야간 자동 복원 검증 11/11 통과(쓰기 가능까지 7.8~12.9초), WAL 10초 주기 RPO 2.3~8.9초 / RTO 11.5~13.6초, 5GB(2,600만 행) zstd 백업(42초) 및 실수 삭제(2,600만→322건) 손실 0건 복구(중단 32.6초)",
                "`ti-wal-restore` 래퍼가 저장소 단절·키 불일치를 exit 126으로 차단해 반쪽 데이터 승격을 방지하고, 키 교체 후 구버전 키 재시도 복구까지 검증",
                "보안 패치 드레인 선행 롤링 적용(2,409건 중 실패 0건 vs 미조정 재부팅 945건 중 58건 실패), 알림 12건→6건 정제(원인 누락 0건), 드리프트 5/6 탐지 및 트러블슈팅 17건 기록"
            ],
            metrics: [
                { label: "PITR Data Loss", value: "0 Rows" },
                { label: "Restore Verify", value: "11/11 (7.8-12.9s)" },
                { label: "Rolling Patch", value: "0 / 2,409 Fail" },
                { label: "TS Runbooks", value: "17 Cases" }
            ],
            link: "https://github.com/iamywl/infra-failure-drill"
        },
        {
            title: "DEVOPS · 3-Cluster K8s, 7-MSA & Data HA Platform",
            domain: "Multi-Cluster Platform",
            role: "Pinned #3 · Gate 0–2 Verified (Phase 3–5 Active)",
            period: "Tart VM K8s v1.35 · Data HA · 7 MSA",
            badge: "Cloud Native Platform",
            headline: "3개 Tart VM 쿠버네티스 클러스터(9노드) 위에 CNPG·Redis Sentinel·Kafka KRaft HA와 7개 고동시성 티켓팅 MSA를 통합 구축하는 플랫폼",
            terminalSnippet: `# Gate 0-2 Independent Verification (PROGRESS.md)
$ kubectl get nodes   # platform(3) + dev(2) + prod(4) = 9/9 Ready (K8s v1.35.11, Cilium 1.20.5)
[GATE-1] CNPG 3-inst sync quorum (0B lag) | Redis Sentinel | Kafka KRaft (13 topics, lag 0)
[GATE-2] Unit 35/35 | Testcontainers 23/23 (100T/40 stock = 0 oversell) | E2E Smoke 38/38 PASS`,
            problem: "선착순 티켓팅과 원장 정산 워크로드는 Read/Write 경합, 초과판매, 중복 결제, 분산 데이터 불일치를 유발하므로, 재현 가능한 멀티클러스터 위에서 데이터 HA와 트랜잭션 정합성을 코드·실험으로 검증해야 합니다.",
            points: [
                "Apple Silicon Tart VM `core` 프로필(platform·dev·prod 3클러스터, 9/9 노드 Ready, K8s v1.35.11, containerd 2.2.1, Cilium 1.20.5)과 SeaweedFS S3·사설 레지스트리 구축 (Gate 0 PASS)",
                "Data HA 계층: CloudNativePG 3인스턴스 동기 쿼럼 복제(지연 0 B) + WAL 아카이빙, Redis Sentinel(1M·2R·3S), Kafka KRaft 3브로커(`min.insync.replicas=2`, lag 0) 구성 (Gate 1 PASS)",
                "7개 티켓팅 MSA 구축 및 독립 재현 검증: 단위 35/35·통합 23/23 통과(100스레드 재고 40 초과판매 0건, 20동시 멱등키 1건 생성, 복식부기 원장 100건 대사 차이 0), dev·prod E2E 스모크 38/38 PASS",
                "투명성 원칙: 20건의 트러블슈팅(`TS-001~TS-020`)과 알려진 한계를 기록하고, Trivy CRITICAL 잔여 조치 및 Phase 3~5(DevSecOps·5-Pillar 관측·k6/Chaos)는 순차 검증 진행 중"
            ],
            metrics: [
                { label: "Clusters / Nodes", value: "3 / 9 Ready" },
                { label: "E2E Smoke", value: "38/38 PASS" },
                { label: "Oversell / Diff", value: "0 / 0" },
                { label: "TS Runbooks", value: "20 Cases" }
            ],
            link: "https://github.com/iamywl/DEVOPS"
        }
    ],

    awards: [
        {
            date: "2026.06",
            title: "Google AI Agent Challenge 2026 — 우수상 (2nd Place)",
            org: "Official Challenge Award",
            badge: "2nd Place · 우수상",
            featured: true,
            desc: "자율형 멀티에이전트 협업 파이프라인 및 검증 기반 자동화 워크플로우 설계",
            metrics: "2nd Place · Autonomous Verification Pipeline"
        },
        {
            date: "2024.06",
            title: "한국정보과학회 우수논문상",
            org: "한국정보과학회",
            badge: "우수논문상",
            featured: false,
            desc: "eBPF 기반 커널 트레이싱 로그와 머신러닝을 활용한 컨테이너 런타임 침해 탐지 연구",
            metrics: "ebpf_NSR 연구 기반"
        },
        {
            date: "2024.07",
            title: "공공데이터 활용 창업경진대회 입상",
            org: "Public Data Competition",
            badge: "입상",
            featured: false,
            desc: "공공데이터 오픈 API 기반 대용량 트래픽 처리 아키텍처 설계 및 프로토타입 구현",
            metrics: "데이터 활용성 우수 평가"
        },
        {
            date: "2022.11",
            title: "전국 대학생 소셜벤처 경진대회 우수상",
            org: "National Student Competition",
            badge: "우수상",
            featured: false,
            desc: "서비스 아키텍처 및 분산 서버 인프라 설계",
            metrics: "전국 본선 우수상"
        },
        {
            date: "2021.11",
            title: "과학 해커톤 대회 우수상",
            org: "Science Hackathon",
            badge: "우수상",
            featured: false,
            desc: "제한된 시간 내 네트워크 백엔드 및 시스템 프로토타입 구현",
            metrics: "해커톤 입상"
        }
    ]
};
