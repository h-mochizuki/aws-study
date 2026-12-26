// SAA 用語集
// { id, term, category, summary, points: [試験で問われやすいポイント], related: [id] }
window.AWS_STUDY.exams.saa.glossary = [
  // ===== コンピューティング =====
  {
    id: "ec2", term: "Amazon EC2", category: "コンピューティング",
    summary: "仮想サーバーを必要な分だけ起動できるサービス。インスタンスタイプで CPU・メモリなどの構成を選ぶ。",
    points: [
      "購入オプション: オンデマンド / リザーブドインスタンス / Savings Plans / スポット / Dedicated Hosts",
      "スポットインスタンスは最大 90% 割引だが、2 分前の通知で中断されることがある。中断に耐えられる処理（バッチなど）向け",
      "プレイスメントグループ: クラスター（低レイテンシー）/ パーティション（大規模分散）/ スプレッド（少数の重要インスタンスを分散配置）",
    ],
    related: ["asg", "ebs", "savings-plans"],
  },
  {
    id: "asg", term: "EC2 Auto Scaling", category: "コンピューティング",
    summary: "負荷やスケジュールに合わせて EC2 インスタンスの数を自動で増やしたり減らしたりする仕組み。",
    points: [
      "スケーリングポリシー: ターゲット追跡 / ステップ / シンプル / スケジュール / 予測",
      "複数 AZ にまたがって配置し、ELB と組み合わせると高可用性になる",
      "ヘルスチェックで異常なインスタンスを自動で入れ替える",
    ],
    related: ["ec2", "elb"],
  },
  {
    id: "lambda", term: "AWS Lambda", category: "コンピューティング",
    summary: "サーバーを管理せずにコードを実行できるサーバーレスのサービス。実行時間とリクエスト数に応じて課金される。",
    points: [
      "最大実行時間は 15 分。これより長い処理は ECS/Fargate や Step Functions を検討する",
      "S3・SQS・DynamoDB Streams・EventBridge などのイベントをきっかけに起動できる",
      "VPC 内のリソースにアクセスする場合は VPC に接続する設定が必要",
      "コールドスタートを避けたい → プロビジョニングされた同時実行",
    ],
    related: ["api-gateway", "step-functions", "sqs"],
  },
  {
    id: "ecs-fargate", term: "Amazon ECS / AWS Fargate", category: "コンピューティング",
    summary: "ECS はコンテナを動かすためのオーケストレーションサービス。Fargate を使うと、コンテナを動かすサーバーの管理が不要になる。",
    points: [
      "起動タイプ: EC2（自分でホストを管理）/ Fargate（サーバーレス）",
      "Kubernetes を使いたい場合は Amazon EKS",
      "「サーバー管理の手間を減らしてコンテナを動かしたい」→ Fargate",
      "タスクロール: コンテナ（タスク）ごとに IAM 権限を与える。タスク実行ロール: イメージの取得やログの出力など、ECS 自体が使う権限",
      "中断されてもよい処理 → Fargate Spot で大きくコストを下げられる",
    ],
    related: ["lambda"],
  },
  {
    id: "elastic-beanstalk", term: "AWS Elastic Beanstalk", category: "コンピューティング",
    summary: "アプリのコードをアップロードするだけで、EC2・ELB・Auto Scaling などの実行環境を自動で作ってくれるサービス（PaaS）。",
    points: ["インフラの知識が少なくても Web アプリをすばやくデプロイしたい場合に向く"],
    related: ["ec2", "asg"],
  },

  // ===== ストレージ =====
  {
    id: "s3", term: "Amazon S3", category: "ストレージ",
    summary: "容量無制限のオブジェクトストレージ。データの耐久性は 99.999999999%（イレブンナイン）。",
    points: [
      "ストレージクラス: Standard / Intelligent-Tiering / Standard-IA / One Zone-IA / Glacier Instant Retrieval / Glacier Flexible Retrieval / Glacier Deep Archive",
      "ライフサイクルルールで、古くなったオブジェクトを安いクラスへ移したり削除したりできる",
      "バージョニング・オブジェクトロック（WORM）・クロスリージョンレプリケーション（CRR）",
      "静的 Web サイトのホスティングが可能。CloudFront と組み合わせるのが定番",
      "遠い地域からのアップロードを速くする → S3 Transfer Acceleration と マルチパートアップロード",
    ],
    related: ["s3-storage-class", "cloudfront", "kms"],
  },
  {
    id: "s3-storage-class", term: "S3 ストレージクラス", category: "ストレージ",
    summary: "アクセス頻度と取り出しにかかる時間に応じて選ぶ、S3 の保存料金のプラン。",
    points: [
      "アクセスパターンが不明・変わりやすい → Intelligent-Tiering",
      "アクセスはまれだが、必要なときはすぐ取り出したい → Standard-IA",
      "再作成できるデータで、低頻度アクセス → One Zone-IA（1 つの AZ にだけ保存）",
      "長期アーカイブで、取り出しに 12 時間以上かかってもよい → Glacier Deep Archive（最も安い）",
    ],
    related: ["s3"],
  },
  {
    id: "ebs", term: "Amazon EBS", category: "ストレージ",
    summary: "EC2 にアタッチして使うブロックストレージ。作成した AZ の中でしか使えない。",
    points: [
      "ボリュームタイプ: gp3 / gp2（汎用 SSD）、io2 / io1（プロビジョンド IOPS SSD）、st1（スループット最適化 HDD）、sc1（Cold HDD）",
      "スナップショットは S3 に保存され、別の AZ や別リージョンにコピーできる",
      "io1/io2 はマルチアタッチ（同じ AZ 内の複数インスタンスから接続）に対応",
    ],
    related: ["ec2", "efs"],
  },
  {
    id: "efs", term: "Amazon EFS", category: "ストレージ",
    summary: "複数の EC2 から同時にマウントできるマネージドの NFS ファイルシステム。複数 AZ からアクセスでき、Linux 向け。",
    points: [
      "「複数インスタンスでファイルを共有したい（Linux）」→ EFS",
      "Windows のファイル共有（SMB）が必要なら FSx for Windows File Server",
      "HPC 向けの高速なファイルシステムなら FSx for Lustre",
    ],
    related: ["ebs", "fsx"],
  },
  {
    id: "fsx", term: "Amazon FSx", category: "ストレージ",
    summary: "サードパーティ製のファイルシステムをマネージドで提供するサービス群。",
    points: [
      "FSx for Windows File Server: SMB・Active Directory との連携",
      "FSx for Lustre: HPC や機械学習向けの高速ファイルシステム。S3 と連携できる",
      "FSx for NetApp ONTAP / OpenZFS もある",
    ],
    related: ["efs"],
  },
  {
    id: "storage-gateway", term: "AWS Storage Gateway", category: "ストレージ",
    summary: "オンプレミス環境から AWS のストレージを使えるようにするハイブリッドストレージサービス。",
    points: [
      "S3 File Gateway: NFS/SMB でファイルを S3 に保存する",
      "Volume Gateway: iSCSI ブロックストレージ（キャッシュ型 / 保管型）",
      "Tape Gateway: 仮想テープライブラリ（既存のバックアップソフトをそのまま使える）",
    ],
    related: ["s3"],
  },

  // ===== データベース =====
  {
    id: "rds", term: "Amazon RDS", category: "データベース",
    summary: "MySQL・PostgreSQL・Oracle・SQL Server などのリレーショナルデータベースをマネージドで提供するサービス。",
    points: [
      "マルチ AZ: スタンバイへ同期レプリケーションし、障害時に自動フェイルオーバーする（可用性のため。読み取りの分散には使えない）",
      "リードレプリカ: 非同期レプリケーションで読み取り処理を分散する（性能のため）。別リージョンにも作成できる",
      "自動バックアップによるポイントインタイムリカバリ（最大 35 日）",
    ],
    related: ["aurora", "rds-proxy"],
  },
  {
    id: "aurora", term: "Amazon Aurora", category: "データベース",
    summary: "AWS が独自に開発した、MySQL / PostgreSQL 互換の高性能なリレーショナルデータベース。",
    points: [
      "データは 3 つの AZ に 6 つのコピーとして保存される。リードレプリカは最大 15 個",
      "Aurora Global Database: リージョン間のレプリケーション（通常 1 秒未満）による災害対策",
      "Aurora Serverless v2: 負荷に応じて容量を自動で増減する",
    ],
    related: ["rds"],
  },
  {
    id: "rds-proxy", term: "Amazon RDS Proxy", category: "データベース",
    summary: "データベースへの接続をプールして使い回すマネージドプロキシ。",
    points: ["Lambda から大量に接続されてデータベースの接続数が上限に達する問題の解決策としてよく出題される"],
    related: ["rds", "lambda"],
  },
  {
    id: "dynamodb", term: "Amazon DynamoDB", category: "データベース",
    summary: "サーバーレスのキーバリュー型 NoSQL データベース。応答は 1 桁ミリ秒と高速。",
    points: [
      "キャパシティモード: オンデマンド / プロビジョンド（Auto Scaling 可）",
      "DAX: インメモリキャッシュで、読み取りをマイクロ秒単位まで速くする",
      "グローバルテーブル: 複数リージョンでのマルチアクティブ構成",
      "DynamoDB Streams で、データの変更をきっかけに Lambda を起動できる",
    ],
    related: ["lambda"],
  },
  {
    id: "elasticache", term: "Amazon ElastiCache", category: "データベース",
    summary: "Redis（Valkey）/ Memcached 互換のマネージドインメモリキャッシュ。",
    points: [
      "データベースの読み取り負荷を減らす、セッション情報を保存する、などの用途",
      "Redis はレプリケーション・永続化・複雑なデータ型に対応。Memcached はシンプルでマルチスレッド",
    ],
    related: ["rds", "dynamodb"],
  },
  {
    id: "redshift", term: "Amazon Redshift", category: "データベース",
    summary: "ペタバイト規模のデータを扱えるデータウェアハウス。列指向で、分析クエリ（OLAP）向け。",
    points: ["Redshift Spectrum を使うと、S3 上のデータを直接クエリできる"],
    related: ["athena"],
  },

  // ===== ネットワーク =====
  {
    id: "vpc", term: "Amazon VPC", category: "ネットワーク",
    summary: "AWS 上に作る、論理的に分離された自分専用の仮想ネットワーク。",
    points: [
      "パブリックサブネット: ルートテーブルにインターネットゲートウェイ（IGW）へのルートがある",
      "プライベートサブネットから外部へ通信するには NAT ゲートウェイ（パブリックサブネットに配置）を使う",
      "セキュリティグループ（インスタンス単位・ステートフル・許可ルールのみ）と ネットワーク ACL（サブネット単位・ステートレス・拒否ルールも書ける）",
    ],
    related: ["nat-gateway", "vpc-endpoint", "security-group"],
  },
  {
    id: "security-group", term: "セキュリティグループ / ネットワーク ACL", category: "ネットワーク",
    summary: "VPC 内の通信を制御する 2 種類のファイアウォール。",
    points: [
      "セキュリティグループ: ENI（インスタンス）単位。ステートフル（戻りの通信は自動で許可される）。許可ルールのみ",
      "ネットワーク ACL: サブネット単位。ステートレス（戻りの通信も明示的に許可が必要）。拒否ルールも書け、ルール番号の順に評価される",
      "「特定の IP アドレスをブロックしたい」→ ネットワーク ACL（または WAF）",
    ],
    related: ["vpc", "waf"],
  },
  {
    id: "nat-gateway", term: "NAT ゲートウェイ", category: "ネットワーク",
    summary: "プライベートサブネットのリソースが、インターネットへ出ていく通信だけをできるようにするマネージドサービス。",
    points: [
      "AZ ごとに作られるリソース。高可用性にするには AZ ごとに配置する",
      "データ処理量に応じて料金がかかる。S3 / DynamoDB 宛ての通信はゲートウェイ型 VPC エンドポイントにすると料金を節約できる",
    ],
    related: ["vpc", "vpc-endpoint"],
  },
  {
    id: "vpc-endpoint", term: "VPC エンドポイント / PrivateLink", category: "ネットワーク",
    summary: "インターネットを経由せずに、VPC から AWS のサービスへプライベートに接続する仕組み。",
    points: [
      "ゲートウェイ型: S3 と DynamoDB のみ。ルートテーブルで設定し、無料",
      "インターフェイス型（PrivateLink）: ENI を作って接続する。多くのサービスに対応し、有料",
    ],
    related: ["vpc", "nat-gateway"],
  },
  {
    id: "transit-gateway", term: "AWS Transit Gateway", category: "ネットワーク",
    summary: "多数の VPC やオンプレミスのネットワークを中心のハブでつなぐサービス。",
    points: [
      "VPC ピアリングは 1 対 1 の接続で、推移的なルーティング（A–B–C を経由した通信）ができない",
      "接続する VPC が多い場合は Transit Gateway のほうが管理しやすい",
    ],
    related: ["vpc", "direct-connect"],
  },
  {
    id: "direct-connect", term: "AWS Direct Connect", category: "ネットワーク",
    summary: "オンプレミスと AWS を専用線でつなぐサービス。帯域が安定し、レイテンシーも安定する。",
    points: [
      "開通までに数週間かかることがある。すぐに必要なら Site-to-Site VPN",
      "Direct Connect のバックアップ回線として VPN を用意する構成が定番",
      "Direct Connect 自体は暗号化されない。暗号化したい場合は上に VPN を重ねる",
    ],
    related: ["transit-gateway"],
  },
  {
    id: "elb", term: "Elastic Load Balancing", category: "ネットワーク",
    summary: "受け取った通信を複数のターゲットに振り分けるロードバランサー。",
    points: [
      "ALB: L7（HTTP/HTTPS）。パスやホスト名に応じたルーティング、Lambda をターゲットにできる、WAF と連携できる",
      "NLB: L4（TCP/UDP）。非常に高い性能、固定 IP（Elastic IP）を割り当てられる",
      "GWLB: ファイアウォールなどのサードパーティ製アプライアンスへ通信を流す",
    ],
    related: ["asg", "waf"],
  },
  {
    id: "route53", term: "Amazon Route 53", category: "ネットワーク",
    summary: "マネージドの DNS サービス。ヘルスチェックの結果に応じた振り分けもできる。",
    points: [
      "ルーティングポリシー: シンプル / 加重 / レイテンシー / フェイルオーバー / 位置情報 / 地理的近接性 / 複数値回答",
      "エイリアスレコード: ELB・CloudFront・S3 などを指定できる。ゾーンの頂点（example.com そのもの）にも設定できる",
    ],
    related: ["cloudfront", "elb"],
  },
  {
    id: "cloudfront", term: "Amazon CloudFront", category: "ネットワーク",
    summary: "世界中のエッジロケーションでコンテンツをキャッシュして配信する CDN。",
    points: [
      "OAC（オリジンアクセスコントロール）で、S3 へのアクセスを CloudFront 経由だけに制限する",
      "署名付き URL / 署名付き Cookie で、有料コンテンツなどへのアクセスを制限できる",
      "WAF・Shield と組み合わせて、エッジで攻撃を防げる",
    ],
    related: ["s3", "global-accelerator", "waf"],
  },
  {
    id: "global-accelerator", term: "AWS Global Accelerator", category: "ネットワーク",
    summary: "AWS のグローバルネットワークを使って通信を高速化するサービス。2 つの固定エニーキャスト IP が提供される。",
    points: [
      "CloudFront との違い: キャッシュはしない。TCP/UDP にも対応し、固定 IP が必要な場合や、リージョン間の素早いフェイルオーバーに向く",
    ],
    related: ["cloudfront"],
  },

  // ===== セキュリティ =====
  {
    id: "iam", term: "AWS IAM", category: "セキュリティ",
    summary: "AWS リソースへのアクセス権限を管理するサービス。ユーザー・グループ・ロール・ポリシーで構成される。",
    points: [
      "EC2 や Lambda から AWS のサービスを呼び出すときは、アクセスキーではなく IAM ロールを使う",
      "最小権限の原則。明示的な Deny は、どの Allow よりも優先される",
      "別アカウントへのアクセスは、クロスアカウントロール（AssumeRole）で行う",
    ],
    related: ["organizations", "kms"],
  },
  {
    id: "organizations", term: "AWS Organizations / SCP", category: "セキュリティ",
    summary: "複数の AWS アカウントをまとめて管理するサービス。SCP（サービスコントロールポリシー）で、アカウントが使える権限の上限を決められる。",
    points: [
      "SCP は権限を与えるものではなく、使える権限の上限（ガードレール）を設定するもの",
      "一括請求（コンソリデーティッドビリング）で、リザーブドインスタンスなどの割引を組織内のアカウントで共有できる",
      "複数アカウント環境の構築を自動化するなら AWS Control Tower",
    ],
    related: ["iam"],
  },
  {
    id: "kms", term: "AWS KMS", category: "セキュリティ",
    summary: "暗号化キーを作成・管理するサービス。多くの AWS サービスの暗号化に使われる。",
    points: [
      "キーの種類: AWS マネージドキー / カスタマーマネージドキー（キーポリシーやローテーションを自分で管理できる）",
      "専用のハードウェア（HSM）を自分だけで使う必要がある場合は CloudHSM",
      "S3 の暗号化方式: SSE-S3 / SSE-KMS / DSSE-KMS / SSE-C",
    ],
    related: ["secrets-manager", "s3"],
  },
  {
    id: "secrets-manager", term: "AWS Secrets Manager", category: "セキュリティ",
    summary: "データベースの認証情報や API キーなどの機密情報を安全に保存し、自動でローテーション（定期的な変更）もできるサービス。",
    points: [
      "「パスワードを自動でローテーションしたい」→ Secrets Manager",
      "設定値の保存が中心で、ローテーションが不要なら Systems Manager Parameter Store（標準パラメータは無料）",
    ],
    related: ["kms"],
  },
  {
    id: "waf", term: "AWS WAF / AWS Shield", category: "セキュリティ",
    summary: "WAF は SQL インジェクションや XSS などから Web アプリを守るファイアウォール。Shield は DDoS 攻撃を防ぐサービス。",
    points: [
      "WAF は CloudFront・ALB・API Gateway・AppSync などに適用できる。レートベースのルールで大量のリクエストを制限できる",
      "Shield Standard は無料で自動的に適用される。Shield Advanced は有料で、DDoS 対応チームのサポートやコスト保護が付く",
    ],
    related: ["cloudfront", "elb"],
  },
  {
    id: "cognito", term: "Amazon Cognito", category: "セキュリティ",
    summary: "Web アプリやモバイルアプリに、ユーザー登録・サインイン・アクセス制御の機能を追加するサービス。",
    points: [
      "ユーザープール: ユーザーの認証（サインアップ・サインイン、ソーシャルログイン）",
      "ID プール: 一時的な AWS 認証情報を発行し、アプリから S3 などへ直接アクセスさせる",
    ],
    related: ["iam", "api-gateway"],
  },
  {
    id: "guardduty", term: "Amazon GuardDuty", category: "セキュリティ",
    summary: "CloudTrail・VPC フローログ・DNS ログなどを分析し、脅威を検出するサービス。",
    points: [
      "GuardDuty: 脅威の検出 / Inspector: EC2 やコンテナの脆弱性スキャン / Macie: S3 内の個人情報などの機密データを検出",
    ],
    related: ["cloudtrail"],
  },

  // ===== 管理・監視 =====
  {
    id: "cloudwatch", term: "Amazon CloudWatch", category: "管理・監視",
    summary: "メトリクス・ログ・アラームによる監視サービス。",
    points: [
      "EC2 のメモリ使用率やディスク使用率は標準では取得できない。CloudWatch エージェントの導入が必要",
      "アラームをきっかけに Auto Scaling・SNS 通知・EC2 の自動復旧などを実行できる",
      "EC2 の復旧アクション（StatusCheckFailed_System）: インスタンス ID・IP アドレスを保ったまま、別のハードウェアに移す",
    ],
    related: ["cloudtrail", "sns"],
  },
  {
    id: "cloudtrail", term: "AWS CloudTrail", category: "管理・監視",
    summary: "AWS アカウント内の API 呼び出し（誰が・いつ・何をしたか）を記録するサービス。",
    points: [
      "「誰が操作したかを調べたい」「監査証跡を残したい」→ CloudTrail",
      "リソースの設定変更の履歴と、ルールに準拠しているかの評価 → AWS Config",
    ],
    related: ["cloudwatch", "config"],
  },
  {
    id: "config", term: "AWS Config", category: "管理・監視",
    summary: "AWS リソースの設定と変更履歴を記録し、ルールに準拠しているかを評価するサービス。",
    points: [
      "例: 「暗号化されていない EBS ボリュームを検出したい」→ Config ルール",
      "準拠していないリソースは、Systems Manager Automation で自動修復できる",
    ],
    related: ["cloudtrail"],
  },
  {
    id: "cloudformation", term: "AWS CloudFormation", category: "管理・監視",
    summary: "テンプレート（YAML / JSON）でインフラをコードとして定義し、自動で構築するサービス（IaC）。",
    points: ["StackSets を使うと、複数のアカウント・複数のリージョンにまとめてデプロイできる"],
    related: [],
  },

  // ===== アプリケーション統合 =====
  {
    id: "sqs", term: "Amazon SQS", category: "アプリケーション統合",
    summary: "フルマネージドのメッセージキュー。コンポーネント同士を疎結合（互いに直接依存しない状態）にする。",
    points: [
      "標準キュー: スループットはほぼ無制限。少なくとも 1 回は配信されるが、順序は保証されない",
      "FIFO キュー: 順序を保証し、重複して処理されない（Exactly-once 処理）",
      "可視性タイムアウト、デッドレターキュー（DLQ）、ロングポーリング",
      "キューに溜まったメッセージ数に応じて、処理する EC2 の台数を Auto Scaling で調整する構成が定番",
    ],
    related: ["sns", "lambda"],
  },
  {
    id: "sns", term: "Amazon SNS", category: "アプリケーション統合",
    summary: "1 つのメッセージを多数の購読者に配信する Pub/Sub 型の通知サービス。",
    points: [
      "ファンアウト: SNS トピックから複数の SQS キューへ配信し、並列に処理する",
      "配信先: メール / SMS / HTTP / Lambda / SQS など",
    ],
    related: ["sqs", "eventbridge"],
  },
  {
    id: "eventbridge", term: "Amazon EventBridge", category: "アプリケーション統合",
    summary: "AWS のサービスや SaaS などで起きたイベントを、ルールに従ってターゲットへ届けるサーバーレスのイベントバス。",
    points: ["cron のようなスケジュール実行もできる（EventBridge Scheduler）"],
    related: ["lambda", "sns"],
  },
  {
    id: "step-functions", term: "AWS Step Functions", category: "アプリケーション統合",
    summary: "複数の Lambda などをつないだワークフローを、ステートマシンとして視覚的に組み立てるサービス。",
    points: ["再試行・エラー処理・並列実行・人による承認待ちなどを、コードを書かずに定義できる"],
    related: ["lambda"],
  },
  {
    id: "api-gateway", term: "Amazon API Gateway", category: "アプリケーション統合",
    summary: "REST / HTTP / WebSocket の API を作成・公開するマネージドサービス。",
    points: [
      "スロットリング（リクエスト数の制限）・キャッシュ・認証（Cognito、Lambda オーソライザー）",
      "Lambda と組み合わせたサーバーレス API が定番",
    ],
    related: ["lambda", "cognito"],
  },

  // ===== 分析 =====
  {
    id: "athena", term: "Amazon Athena", category: "分析",
    summary: "S3 上のデータを、サーバーを用意せずに SQL で直接分析できるサービス。スキャンしたデータ量に応じて課金される。",
    points: ["Parquet などの列指向形式に変換したり、パーティション分割したりすると、スキャン量とコストを減らせる"],
    related: ["s3", "glue"],
  },
  {
    id: "glue", term: "AWS Glue", category: "分析",
    summary: "サーバーレスの ETL（データの抽出・変換・ロード）サービス。データカタログ（データの場所や構造の一覧）も管理できる。",
    points: ["クローラーで S3 などのデータの構造（スキーマ）を自動で検出し、データカタログに登録する"],
    related: ["athena"],
  },
  {
    id: "kinesis", term: "Amazon Kinesis", category: "分析",
    summary: "ストリーミングデータ（次々と発生するデータ）をリアルタイムに収集・処理するサービス群。",
    points: [
      "Kinesis Data Streams: リアルタイム処理。シャードで処理能力を調整し、データの再読み込みもできる",
      "Amazon Data Firehose（旧 Kinesis Data Firehose）: S3・Redshift などへほぼリアルタイムに配信。管理がほぼ不要",
    ],
    related: ["s3", "lambda"],
  },

  // ===== 移行・コスト =====
  {
    id: "dms", term: "AWS DMS", category: "移行・転送",
    summary: "データベースを、なるべく停止時間を少なくしながら AWS へ移行するサービス。",
    points: ["種類の異なるデータベースへ移行する場合は、AWS SCT（Schema Conversion Tool）でスキーマを変換してから使う"],
    related: ["rds"],
  },
  {
    id: "snow-family", term: "AWS Snow Family / DataSync", category: "移行・転送",
    summary: "大容量データを AWS へ移すための手段。",
    points: [
      "Snowball Edge: 物理デバイスを使って、テラバイト〜ペタバイト級のデータをオフラインで運ぶ（回線が細い場合に有効）",
      "DataSync: ネットワーク経由で、オンプレミスと S3 / EFS / FSx の間のデータ転送を自動化・高速化する",
    ],
    related: ["s3"],
  },
  {
    id: "savings-plans", term: "Savings Plans / リザーブドインスタンス", category: "コスト管理",
    summary: "1 年または 3 年の利用を約束（コミット）する代わりに、料金が割引されるプラン。",
    points: [
      "Compute Savings Plans: EC2・Fargate・Lambda に適用され、インスタンスファミリーやリージョンが変わっても割引が続く（最も柔軟）",
      "EC2 Instance Savings Plans: 特定のリージョンとインスタンスファミリーに限定される代わりに、割引率が高い",
      "長期間安定して使い続けるワークロード → Savings Plans / RI。中断されてもよい処理 → スポット",
    ],
    related: ["ec2"],
  },
  {
    id: "backup", term: "AWS Backup / 災害対策（DR）戦略", category: "管理・監視",
    summary: "AWS Backup は複数のサービスのバックアップを一元管理するサービス。DR 戦略は RTO と RPO の目標に応じて選ぶ。",
    points: [
      "RTO: 障害が起きてから復旧するまでの目標時間。RPO: どの時点までのデータを失ってよいかの目標",
      "DR 戦略（コストが低い順）: バックアップ & リストア → パイロットライト → ウォームスタンバイ → マルチサイト（アクティブ / アクティブ）",
    ],
    related: ["aurora", "s3"],
  },
  {
    id: "ssm", term: "AWS Systems Manager", category: "管理・監視",
    summary: "EC2 やオンプレミスのサーバーをまとめて運用・管理するためのツール群。",
    points: [
      "Session Manager: 受信ポートを開けず、踏み台サーバーも使わずに EC2 へ接続できる。操作のログも残せる",
      "Patch Manager: OS のパッチ適用を自動化する / Run Command: 複数のインスタンスで一斉にコマンドを実行する",
      "Parameter Store: 設定値や機密情報を保存する（自動ローテーションが必要なら Secrets Manager）",
    ],
    related: ["ec2", "secrets-manager", "iam"],
  },
  {
    id: "cost-tools", term: "コスト管理ツール（Cost Explorer / Budgets / Compute Optimizer）", category: "コスト管理",
    summary: "AWS の利用料金を見える化し、予算を管理し、最適化するためのツール群。",
    points: [
      "Cost Explorer: 料金の分析と可視化、将来の料金の予測",
      "Cost Anomaly Detection: 機械学習で、いつもと違う料金の増え方を検出して通知する（予算額を決めなくてよい）",
      "AWS Budgets: 予算を設定し、実際の料金や予測される料金がしきい値を超えたら通知する",
      "コスト配分タグ: タグごと（部署やプロジェクトごと）に料金を集計する",
      "Compute Optimizer: 使用状況をもとに、EC2 などの適切なサイズを推奨する（ライトサイジング）",
      "Trusted Advisor: コスト・セキュリティ・性能などのベストプラクティスに沿っているかを確認する",
    ],
    related: ["savings-plans", "organizations"],
  },

  // ===== 追加分 =====
  {
    id: "eks", term: "Amazon EKS", category: "コンピューティング",
    summary: "Kubernetes のコントロールプレーン（クラスターを管理する部分）を AWS が管理してくれるサービス。",
    points: [
      "「既存の Kubernetes のマニフェストやツールをそのまま使いたい」→ EKS。AWS 独自の仕組みでよければ ECS",
      "ワーカーノードは、マネージドノードグループ（EC2）か Fargate で動かせる",
    ],
    related: ["ecs-fargate"],
  },
  {
    id: "aws-batch", term: "AWS Batch", category: "コンピューティング",
    summary: "大量のバッチジョブを、ジョブキューで管理しながら、必要なコンピューティングリソースを自動で用意して実行するサービス。",
    points: [
      "ジョブの依存関係・優先度・再試行を管理できる。EC2（スポットも可）や Fargate で実行する",
      "15 分を超える処理や、大量の並列処理 → Lambda ではなく Batch を検討する",
    ],
    related: ["ec2", "lambda"],
  },
  {
    id: "documentdb", term: "Amazon DocumentDB", category: "データベース",
    summary: "MongoDB と互換性のある、マネージドのドキュメントデータベース。",
    points: ["「MongoDB をマネージドに移行したい。コードの変更は最小限にしたい」→ DocumentDB"],
    related: ["dynamodb"],
  },
  {
    id: "neptune", term: "Amazon Neptune", category: "データベース",
    summary: "マネージドのグラフデータベース。データどうしの関係（つながり）をたどるクエリが得意。",
    points: [
      "用途: SNS の友達関係、レコメンド、不正検知、ナレッジグラフ",
      "クエリ言語: Gremlin / openCypher / SPARQL",
    ],
    related: ["dynamodb"],
  },
  {
    id: "iam-identity-center", term: "AWS IAM Identity Center", category: "セキュリティ",
    summary: "複数の AWS アカウントや業務アプリへのシングルサインオン（SSO）を、まとめて管理するサービス（旧称: AWS SSO）。",
    points: [
      "Active Directory や外部の ID プロバイダー（Okta、Microsoft Entra ID など）と連携できる",
      "権限セットで、アカウントごとに与える権限を管理する。社員向けの AWS へのアクセスは、IAM ユーザーではなくこちらが推奨されている",
    ],
    related: ["iam", "organizations", "control-tower"],
  },
  {
    id: "control-tower", term: "AWS Control Tower", category: "セキュリティ",
    summary: "ベストプラクティスに沿った複数アカウント環境（ランディングゾーン）を自動で作り、管理するサービス。",
    points: [
      "コントロール（ガードレール）: 予防的（SCP などで禁止する）/ 検出的（Config で検出する）/ 事前対応（CloudFormation フックでデプロイ前に確認する）",
      "Account Factory で、ルールに沿った新しいアカウントを作れる",
    ],
    related: ["organizations", "iam-identity-center", "config"],
  },
  {
    id: "acm", term: "AWS Certificate Manager（ACM）", category: "セキュリティ",
    summary: "SSL/TLS 証明書を発行・管理するサービス。パブリック証明書は無料で、自動で更新される。",
    points: [
      "ALB・CloudFront・API Gateway などに設定して、HTTPS を使えるようにする",
      "CloudFront で使う証明書は、バージニア北部リージョン（us-east-1）で発行・インポートする必要がある",
    ],
    related: ["cloudfront", "elb"],
  },
  {
    id: "transfer-family", term: "AWS Transfer Family", category: "移行・転送",
    summary: "SFTP / FTPS / FTP / AS2 でのファイル転送を、S3 や EFS に直接つなげるマネージドサービス。",
    points: ["「取引先が SFTP でファイルを送ってくる。サーバーは管理したくない。保存先は S3」→ Transfer Family"],
    related: ["s3", "efs"],
  },
  {
    id: "opensearch", term: "Amazon OpenSearch Service", category: "分析",
    summary: "OpenSearch（Elasticsearch から派生したもの）をマネージドで提供するサービス。全文検索やログ分析に使う。",
    points: [
      "OpenSearch Dashboards でデータを可視化できる",
      "Data Firehose や CloudWatch Logs のサブスクリプションから、データをほぼリアルタイムに取り込める",
    ],
    related: ["kinesis", "cloudwatch"],
  },
  {
    id: "quicksight", term: "Amazon QuickSight", category: "分析",
    summary: "サーバーレスの BI（ビジネスインテリジェンス）サービス。データを集計・可視化するダッシュボードを作れる。",
    points: [
      "Athena・Redshift・RDS・S3 などをデータソースにできる",
      "閲覧者にはセッション単位の課金も選べるので、たまにしか見ない大勢の利用者にも安く提供できる",
    ],
    related: ["athena", "redshift"],
  },

  // ===== 追加分（2） =====
  {
    id: "instance-store", term: "インスタンスストア", category: "ストレージ",
    summary: "EC2 のホストコンピューターに物理的に付いている、一時的なブロックストレージ。非常に高速だが、データは消える可能性がある。",
    points: [
      "インスタンスを停止・休止・終了すると、データは消える（再起動では残る）",
      "用途: キャッシュ、バッファ、一時ファイルなど、消えても困らないデータ。残したいデータは EBS や S3 に保存する",
    ],
    related: ["ebs", "ec2"],
  },
  {
    id: "hybrid-edge", term: "AWS Outposts / Local Zones / Wavelength", category: "コンピューティング",
    summary: "AWS のインフラを、ユーザーやオンプレミスの近くに置くためのサービス群。",
    points: [
      "Outposts: AWS のハードウェアを自社のデータセンターに設置する。データをオンプレミスに置く必要がある場合や、オンプレミスのシステムと超低レイテンシーで通信したい場合に使う",
      "Local Zones: 大都市の近くに AWS のリソースを置き、その地域のユーザーに 1 桁ミリ秒のレイテンシーで提供する",
      "Wavelength: 通信事業者の 5G ネットワークの中に AWS のリソースを置く（モバイル向けの超低レイテンシー）",
    ],
    related: ["ec2"],
  },
  {
    id: "network-firewall", term: "AWS Network Firewall", category: "ネットワーク",
    summary: "VPC に配置する、マネージドのネットワークファイアウォール。通信の中身を検査するステートフルなルールや、侵入防止（IPS）を使える。",
    points: [
      "ドメイン名でのフィルタリング（例: 許可したドメインへの外向きの通信だけを通す）ができる",
      "セキュリティグループやネットワーク ACL（IP アドレスとポートだけで判定）よりも、細かい検査ができる",
    ],
    related: ["vpc", "security-group", "firewall-manager"],
  },
  {
    id: "ram", term: "AWS Resource Access Manager（RAM）", category: "管理・監視",
    summary: "AWS のリソースを、ほかのアカウントや組織内のアカウントと共有するサービス。",
    points: [
      "共有できるリソースの例: Transit Gateway、VPC のサブネット（VPC 共有）、Route 53 Resolver のルール",
      "ネットワークを 1 つのアカウントにまとめて、ほかのアカウントに使わせる構成で使う",
    ],
    related: ["transit-gateway", "organizations", "vpc"],
  },
  {
    id: "firewall-manager", term: "AWS Firewall Manager", category: "セキュリティ",
    summary: "組織内の全アカウントに、WAF・Shield Advanced・セキュリティグループ・Network Firewall のルールをまとめて適用・管理するサービス。",
    points: [
      "AWS Organizations が前提。新しく作られたアカウントやリソースにも、ルールを自動で適用する",
      "「全アカウントの ALB に、共通の WAF ルールを必ず適用したい」→ Firewall Manager",
    ],
    related: ["waf", "organizations", "network-firewall"],
  },
  {
    id: "amazon-mq", term: "Amazon MQ", category: "アプリケーション統合",
    summary: "Apache ActiveMQ や RabbitMQ をマネージドで提供するメッセージブローカー。",
    points: [
      "JMS・AMQP・MQTT・STOMP などの標準プロトコルを使っている既存のアプリを、コードを書き換えずに移行したい場合に使う",
      "新しく作るアプリなら、SQS や SNS のほうがスケーラブルで簡単",
      "アクティブ / スタンバイの構成で、複数の AZ にまたがって冗長化できる",
    ],
    related: ["sqs", "sns"],
  },
  {
    id: "appsync", term: "AWS AppSync", category: "アプリケーション統合",
    summary: "マネージドの GraphQL API サービス。サブスクリプションで、データの更新をリアルタイムにクライアントへ届けられる。",
    points: [
      "DynamoDB・Lambda・RDS・HTTP など、複数のデータソースを 1 つの API にまとめられる",
      "「チャットやライブ更新のように、リアルタイムに更新される画面を作りたい」→ AppSync",
    ],
    related: ["api-gateway", "dynamodb", "lambda"],
  },
  {
    id: "lake-formation", term: "AWS Lake Formation", category: "分析",
    summary: "S3 上のデータレイクを作り、アクセス権限を一元的に管理するサービス。",
    points: [
      "テーブル単位だけでなく、列・行・セル単位で細かくアクセス権限を設定できる",
      "Glue データカタログと連携し、Athena・Redshift Spectrum・EMR などからのアクセスにも同じ権限が適用される",
    ],
    related: ["glue", "athena", "s3"],
  },
  {
    id: "emr", term: "Amazon EMR", category: "分析",
    summary: "Apache Spark や Hadoop などのビッグデータ処理を、マネージドなクラスターで実行するサービス。",
    points: [
      "ノードの種類: プライマリノード / コアノード（HDFS にデータを保存する）/ タスクノード（計算だけを行う）",
      "タスクノードにスポットインスタンスを使うと、データを失わずにコストを下げられる",
      "サーバーを管理したくない場合は EMR Serverless もある",
    ],
    related: ["glue", "s3", "ec2"],
  },
  {
    id: "drs", term: "AWS Elastic Disaster Recovery（DRS）", category: "移行・転送",
    summary: "オンプレミスやほかのクラウドのサーバーを、ブロック単位で継続的に AWS へレプリケーションし、災害時にすばやく復旧させるサービス。",
    points: [
      "普段は低コストのステージング領域にデータを複製しておき、障害時にだけ本番用のサーバーを起動する",
      "RPO は秒単位、RTO は分単位を目指せる。復旧後に元の環境へ戻すフェイルバックにも対応",
    ],
    related: ["backup"],
  },
  {
    id: "ai-services", term: "AI / ML サービス（Rekognition / Textract / Comprehend など）", category: "機械学習",
    summary: "機械学習の専門知識がなくても、API を呼び出すだけで使える学習済みの AI サービス群。",
    points: [
      "Rekognition: 画像や動画の分析（顔、物体、不適切なコンテンツの検出） / Textract: 文書から文字・フォーム・表を抽出する",
      "Comprehend: テキストの感情分析・エンティティ抽出 / Transcribe: 音声をテキストに変換 / Polly: テキストを音声に変換 / Translate: 翻訳",
      "独自のモデルを作って学習させたい場合は Amazon SageMaker AI",
    ],
    related: ["lambda", "s3"],
  },

  // ===== 追加分（3） =====
  {
    id: "ami", term: "AMI（Amazon マシンイメージ）", category: "コンピューティング",
    summary: "EC2 インスタンスを起動するためのテンプレート。OS・設定・アプリケーション・EBS スナップショットを含む。",
    points: [
      "AMI はリージョンごとのリソース。別のリージョンで使うには AMI をコピーする（DR でよく使う）",
      "設定済みの AMI（ゴールデンイメージ）から起動すると、起動にかかる時間を短くできる。作成の自動化には EC2 Image Builder を使う",
    ],
    related: ["ec2", "ebs", "backup"],
  },
  {
    id: "efa", term: "Elastic Fabric Adapter（EFA）", category: "コンピューティング",
    summary: "HPC や機械学習の分散学習のために、インスタンスどうしを超低レイテンシーでつなぐネットワークインターフェイス。",
    points: [
      "MPI などで密に連携する HPC ワークロード → EFA とクラスタープレイスメントグループを組み合わせる",
      "ENA（拡張ネットワーキング）は一般的な高速ネットワーク。EFA は OS を経由しない通信ができ、さらに低レイテンシー",
    ],
    related: ["ec2"],
  },
  {
    id: "ecr", term: "Amazon ECR", category: "コンピューティング",
    summary: "Docker / OCI コンテナイメージを保存・管理する、マネージドのコンテナレジストリ。",
    points: [
      "イメージスキャン: push したときに脆弱性をスキャンする（拡張スキャンでは Amazon Inspector を使う）",
      "ライフサイクルポリシー: 古いイメージやタグのないイメージを自動で削除し、保存の料金を抑える",
      "クロスリージョン / クロスアカウントのレプリケーションに対応",
    ],
    related: ["ecs-fargate", "eks"],
  },
  {
    id: "keyspaces", term: "Amazon Keyspaces", category: "データベース",
    summary: "Apache Cassandra と互換性のある、サーバーレスのデータベース。",
    points: ["「Cassandra クラスターの運用をやめたい。CQL のコードはそのまま使いたい」→ Keyspaces"],
    related: ["dynamodb"],
  },
  {
    id: "memorydb", term: "Amazon MemoryDB", category: "データベース",
    summary: "Valkey / Redis OSS と互換性のある、データを永続的に保存できるインメモリデータベース。",
    points: [
      "複数の AZ にまたがるトランザクションログでデータを保存するので、キャッシュではなくプライマリデータベースとして使える",
      "ElastiCache: 主にキャッシュ用 / MemoryDB: 永続性が必要なプライマリデータベース用",
    ],
    related: ["elasticache"],
  },
  {
    id: "vpc-flow-logs", term: "VPC フローログ", category: "ネットワーク",
    summary: "VPC・サブネット・ENI を通る IP 通信の情報（送信元・送信先・ポート・許可されたか拒否されたか）を記録する機能。",
    points: [
      "保存先: CloudWatch Logs / S3 / Data Firehose",
      "記録されるのは通信のメタデータで、パケットの中身は記録されない（中身が必要ならトラフィックミラーリング）",
      "「通信がセキュリティグループや NACL で拒否されていないか調べたい」→ フローログ",
    ],
    related: ["vpc", "security-group", "cloudwatch"],
  },
  {
    id: "elastic-ip", term: "Elastic IP アドレス", category: "ネットワーク",
    summary: "AWS アカウントに確保しておける、固定のパブリック IPv4 アドレス。",
    points: [
      "障害時に、別のインスタンスへ付け替えられる",
      "パブリック IPv4 アドレスは、使用中かどうかにかかわらず時間単位で料金がかかる",
      "NLB や Global Accelerator を使えば、インスタンスに直接付けなくても固定 IP で公開できる",
    ],
    related: ["ec2", "elb", "global-accelerator"],
  },
  {
    id: "edge-functions", term: "CloudFront Functions / Lambda@Edge", category: "ネットワーク",
    summary: "CloudFront のエッジロケーションでコードを実行し、リクエストやレスポンスを加工する仕組み。",
    points: [
      "CloudFront Functions: 軽い処理（ヘッダーの書き換え、URL のリダイレクト、簡単なトークン検証）向け。サブミリ秒で、非常に安い。ビューワーリクエスト / レスポンスでのみ動く",
      "Lambda@Edge: 重い処理や、外部へのネットワークアクセスが必要な処理向け。オリジンリクエスト / レスポンスでも動く",
    ],
    related: ["cloudfront", "lambda"],
  },
  {
    id: "security-hub", term: "AWS Security Hub", category: "セキュリティ",
    summary: "複数のアカウントのセキュリティの状態をまとめて確認し、ベストプラクティスに沿っているかをチェックするサービス。",
    points: [
      "GuardDuty・Inspector・Macie などの検出結果を 1 か所に集約する",
      "AWS 基礎セキュリティのベストプラクティスや CIS ベンチマークに沿っているかを自動でチェックする（内部で AWS Config を使う）",
    ],
    related: ["guardduty", "config", "detective"],
  },
  {
    id: "detective", term: "Amazon Detective", category: "セキュリティ",
    summary: "CloudTrail・VPC フローログ・GuardDuty の検出結果などを自動で関連付け、セキュリティの問題の原因調査を助けるサービス。",
    points: ["GuardDuty が「検出する」、Detective が「なぜ起きたのか、何が影響を受けたのかを調べる」"],
    related: ["guardduty", "security-hub", "vpc-flow-logs"],
  },
  {
    id: "sagemaker", term: "Amazon SageMaker AI", category: "機械学習",
    summary: "機械学習のモデルを作り、学習させ、デプロイ（推論用のエンドポイントとして公開）するまでを一通り行えるマネージドサービス。",
    points: [
      "学習済みの AI サービス（Rekognition など）で足りない場合や、独自のデータで独自のモデルを作りたい場合に使う",
      "学習処理にスポットインスタンスを使う「マネージドスポットトレーニング」で、コストを下げられる",
    ],
    related: ["ai-services", "s3"],
  },

  // ===== 追加分（4） =====
  {
    id: "s3-event-notifications", term: "S3 イベント通知", category: "ストレージ",
    summary: "S3 でオブジェクトの作成や削除などが起きたときに、ほかのサービスへ通知して処理を始める仕組み。",
    points: [
      "通知先: Lambda / SQS / SNS / EventBridge",
      "「画像がアップロードされたら、サムネイルを自動で作りたい」→ S3 イベント通知で Lambda を起動する",
      "EventBridge に送ると、細かいフィルタリングや、複数のターゲットへの配信ができる",
    ],
    related: ["s3", "lambda", "sqs", "eventbridge"],
  },
  {
    id: "s3-presigned-url", term: "S3 署名付き URL", category: "ストレージ",
    summary: "非公開の S3 オブジェクトに、期限付きでアクセス（ダウンロード・アップロード）させるための URL。",
    points: [
      "URL を作った人（IAM ユーザーやロール）の権限で、有効期限が切れるまでアクセスできる",
      "バケットを公開せずに、特定のユーザーにだけファイルを渡せる",
      "CloudFront 経由で配信する場合は、CloudFront の署名付き URL / 署名付き Cookie を使う",
    ],
    related: ["s3", "cloudfront", "iam"],
  },
  {
    id: "dlm", term: "EBS スナップショットの管理（Data Lifecycle Manager / アーカイブ）", category: "ストレージ",
    summary: "EBS スナップショットの作成・保持・削除を自動化し、長期保存するスナップショットを安く保管する仕組み。",
    points: [
      "Data Lifecycle Manager: タグをもとに、スナップショットや AMI の作成と削除を自動化する",
      "スナップショットアーカイブ: めったに使わないスナップショットを最大 75% 安く保管できる（最低 90 日間の保管、復元に 24〜72 時間）",
      "複数のサービスのバックアップをまとめて管理するなら AWS Backup",
    ],
    related: ["ebs", "backup"],
  },
  {
    id: "dx-gateway", term: "Direct Connect ゲートウェイ", category: "ネットワーク",
    summary: "1 つの Direct Connect 接続から、複数のリージョンにある複数の VPC へ接続できるようにするリソース。",
    points: [
      "仮想プライベートゲートウェイ（VGW）や Transit Gateway と関連付けて使う",
      "「Direct Connect を 1 本だけ引いて、東京と大阪の VPC の両方につなぎたい」→ Direct Connect ゲートウェイ",
    ],
    related: ["direct-connect", "transit-gateway"],
  },
  {
    id: "vpn", term: "AWS Site-to-Site VPN / Client VPN", category: "ネットワーク",
    summary: "インターネットを通して、オンプレミスや社員の端末と AWS を暗号化された通信でつなぐサービス。",
    points: [
      "Site-to-Site VPN: 拠点（オンプレミス）と VPC を IPsec でつなぐ。数分〜数時間で使い始められる。1 つの接続にトンネルが 2 本ある",
      "1 本のトンネルの帯域では足りない場合 → Transit Gateway の ECMP で複数のトンネルを束ねる",
      "Client VPN: 社員の PC などから、VPC 内のリソースに安全に接続する",
    ],
    related: ["direct-connect", "transit-gateway", "vpc"],
  },
  {
    id: "route53-resolver", term: "Route 53 Resolver（インバウンド / アウトバウンドエンドポイント）", category: "ネットワーク",
    summary: "VPC とオンプレミスの間で DNS の名前解決をお互いにできるようにする仕組み。",
    points: [
      "インバウンドエンドポイント: オンプレミスから、VPC 内の名前（プライベートホストゾーンなど）を解決する",
      "アウトバウンドエンドポイントと転送ルール: VPC から、オンプレミスの DNS サーバーにある名前を解決する",
      "転送ルールは RAM でほかのアカウントと共有できる",
    ],
    related: ["route53", "direct-connect", "ram"],
  },
  {
    id: "iam-policy-types", term: "IAM ポリシーの種類とアクセス許可の境界", category: "セキュリティ",
    summary: "IAM では複数の種類のポリシーを組み合わせて、最終的に許可されるかどうかが決まる。",
    points: [
      "アイデンティティベースのポリシー（ユーザー・ロールに付ける）/ リソースベースのポリシー（S3 のバケットポリシーなど）",
      "アクセス許可の境界（Permissions Boundary）: ユーザーやロールが持てる権限の上限を決める。開発者にロールの作成を任せつつ、強い権限を与えさせないために使う",
      "SCP（組織単位の上限）・アクセス許可の境界・セッションポリシーは、権限を与えるのではなく上限を決めるもの",
    ],
    related: ["iam", "organizations"],
  },
  {
    id: "inspector", term: "Amazon Inspector", category: "セキュリティ",
    summary: "EC2・ECR のコンテナイメージ・Lambda 関数のソフトウェアの脆弱性や、意図せずネットワークに公開されている状態を、自動で継続的にスキャンするサービス。",
    points: [
      "新しい脆弱性（CVE）が公開されたり、ソフトウェアが更新されたりすると、自動でスキャンし直す",
      "検出結果は Security Hub や EventBridge に送れる",
    ],
    related: ["guardduty", "ecr", "security-hub"],
  },
  {
    id: "macie", term: "Amazon Macie", category: "セキュリティ",
    summary: "機械学習とパターンマッチングを使い、S3 にある個人情報などの機密データを検出するサービス。",
    points: [
      "S3 バケットが公開されていないか、暗号化されているかなども評価する",
      "検出結果は EventBridge に送れるので、SNS での通知や Lambda での自動対応につなげられる",
    ],
    related: ["s3", "guardduty", "eventbridge"],
  },
  {
    id: "trusted-advisor", term: "AWS Trusted Advisor", category: "コスト管理",
    summary: "AWS アカウントを自動でチェックし、ベストプラクティスに沿っていない点や改善できる点を教えてくれるサービス。",
    points: [
      "チェックする観点: コスト最適化 / セキュリティ / 耐障害性 / パフォーマンス / サービスクォータ / 運用上の優秀性",
      "例: 使用率の低い EC2、使われていないロードバランサーや EBS、関連付けられていない Elastic IP、公開されている S3 バケット",
      "すべてのチェックを使うには、ビジネスサポート以上のサポートプランが必要",
    ],
    related: ["cost-tools"],
  },

  // ===== 追加分（5） =====
  {
    id: "asg-lifecycle", term: "Auto Scaling のライフサイクルフック / ウォームプール", category: "コンピューティング",
    summary: "Auto Scaling でインスタンスを起動・終了するときの動きを、細かく調整するための機能。",
    points: [
      "ライフサイクルフック: 起動時や終了時にインスタンスを待機状態にして、独自の処理（ソフトのインストール、ログの退避など）を行う",
      "ウォームプール: 初期化を済ませたインスタンスを停止した状態などで待機させておき、スケールアウトを速くする（起動に時間がかかるアプリ向け）",
    ],
    related: ["asg", "ec2"],
  },
  {
    id: "s3-access-points", term: "S3 アクセスポイント / ブロックパブリックアクセス", category: "ストレージ",
    summary: "S3 バケットへのアクセスを、用途ごとに分けたり、公開を防いだりするための機能。",
    points: [
      "アクセスポイント: 1 つのバケットに、アプリやチームごとの入り口（専用のポリシー付き）を作る。VPC からのアクセスだけに限定することもできる",
      "多くのチームで 1 つのバケットを共有していて、バケットポリシーが複雑になりすぎた場合に使う",
      "ブロックパブリックアクセス: バケット単位やアカウント単位で、公開する設定をまとめて禁止する（新しいバケットではデフォルトで有効）",
    ],
    related: ["s3", "vpc-endpoint"],
  },
  {
    id: "storage-lens", term: "S3 Storage Lens", category: "ストレージ",
    summary: "組織全体の S3 の使い方を見える化し、コスト削減やデータ保護のための推奨を示してくれる分析ツール。",
    points: [
      "例: 完了していないマルチパートアップロード、古いバージョンのオブジェクト、ライフサイクルルールのないバケットを見つける",
      "Organizations と連携して、全アカウント・全リージョンの状況をまとめて確認できる",
    ],
    related: ["s3", "s3-storage-class", "cost-tools"],
  },
  {
    id: "rds-blue-green", term: "RDS ブルー/グリーンデプロイ", category: "データベース",
    summary: "本番のデータベース（ブルー）と同期した検証用の環境（グリーン）を作り、変更を確かめてから短い停止で切り替える仕組み。",
    points: [
      "メジャーバージョンのアップグレードや、スキーマ・パラメータの変更を安全に行える",
      "切り替えは通常 1 分以内で終わり、エンドポイント名は変わらない（アプリの設定変更が不要）",
    ],
    related: ["rds", "aurora"],
  },
  {
    id: "cache-strategies", term: "キャッシュ戦略（遅延読み込み / ライトスルー / TTL）", category: "データベース",
    summary: "ElastiCache などにデータをキャッシュするときの、データの入れ方と更新のしかた。",
    points: [
      "遅延読み込み（キャッシュアサイド）: キャッシュになければ DB から読み、キャッシュに入れる。必要なデータだけがキャッシュされるが、古いデータが残ることがある",
      "ライトスルー: DB に書き込むときに、キャッシュも同時に更新する。キャッシュは常に新しいが、使われないデータもキャッシュされる",
      "TTL（有効期限）を組み合わせると、古いデータが残り続けるのを防げる",
    ],
    related: ["elasticache", "rds", "dynamodb"],
  },
  {
    id: "elb-features", term: "ELB の機能（登録解除の遅延 / スティッキーセッション / クロスゾーン負荷分散）", category: "ネットワーク",
    summary: "ロードバランサーの振り分け方や、インスタンスを外すときの動きを調整する機能。",
    points: [
      "登録解除の遅延（Connection Draining）: インスタンスを外すとき、処理中のリクエストが終わるまで待つ（デフォルト 300 秒）",
      "スティッキーセッション: 同じユーザーのリクエストを、同じインスタンスに送り続ける（Cookie を使う）",
      "クロスゾーン負荷分散: AZ をまたいで、全インスタンスに均等に振り分ける（ALB では常に有効、NLB ではデフォルトで無効）",
    ],
    related: ["elb", "asg"],
  },
  {
    id: "sts", term: "AWS STS（Security Token Service）", category: "セキュリティ",
    summary: "一時的な AWS の認証情報（アクセスキー・シークレットキー・セッショントークン）を発行するサービス。",
    points: [
      "AssumeRole: IAM ロールを引き受けて、一時的な認証情報を受け取る（クロスアカウントアクセスでよく使う）",
      "外部 ID（ExternalId）: 他社にロールを使わせるとき、信頼ポリシーの条件に入れて「混乱した代理（Confused Deputy）」の問題を防ぐ",
      "AssumeRoleWithWebIdentity / AssumeRoleWithSAML: 外部の ID プロバイダーで認証したユーザーに、一時的な認証情報を発行する",
    ],
    related: ["iam", "cognito", "iam-identity-center"],
  },
  {
    id: "access-analyzer", term: "IAM Access Analyzer", category: "セキュリティ",
    summary: "IAM のポリシーやリソースの設定を分析し、意図しない外部への公開や、使われていない権限を見つけるサービス。",
    points: [
      "外部アクセスの検出: S3 バケット・KMS キー・IAM ロールなどが、組織の外から使える状態になっていないかを調べる",
      "未使用のアクセスの検出、CloudTrail のログをもとにした最小権限のポリシーの生成、ポリシーの文法チェックもできる",
    ],
    related: ["iam", "iam-policy-types", "s3"],
  },
  {
    id: "tag-policies", term: "タグポリシー（AWS Organizations）", category: "管理・監視",
    summary: "組織内の全アカウントで、リソースに付けるタグのキーと値の書き方をそろえるためのポリシー。",
    points: [
      "例: CostCenter というキーの書き方（大文字・小文字）や、使ってよい値を決める",
      "コスト配分タグと組み合わせると、部署やプロジェクトごとのコストを正しく集計できる",
    ],
    related: ["organizations", "cost-tools"],
  },
  {
    id: "directory-service", term: "AWS Directory Service", category: "セキュリティ",
    summary: "AWS で Microsoft Active Directory（AD）を使えるようにするサービス。Windows ワークロードやオンプレミスの AD との連携で使う。",
    points: [
      "AWS Managed Microsoft AD: AWS 上に本物の AD を作る。オンプレミスの AD と信頼関係（Trust）を結べる",
      "AD Connector: サインインなどの要求をオンプレミスの AD に転送するプロキシ。AWS 側にディレクトリのデータは置かない",
      "「オンプレミスの AD のアカウントで、コンソールや WorkSpaces にサインインしたい」→ AD Connector や IAM Identity Center",
    ],
    related: ["iam-identity-center", "fsx", "vpn"],
  },
  {
    id: "well-architected", term: "AWS Well-Architected フレームワーク", category: "管理・監視",
    summary: "AWS 上で良い設計をするための考え方とベストプラクティスをまとめたもの。6 つの柱で整理されている。",
    points: [
      "6 つの柱: 運用上の優秀性 / セキュリティ / 信頼性 / パフォーマンス効率 / コスト最適化 / 持続可能性",
      "AWS Well-Architected Tool: 自分のワークロードを質問に答えながらレビューし、改善点を見つける無料のサービス",
      "SAA の 4 つの分野（セキュア / 弾力性 / 高性能 / コスト最適化）は、この柱の考え方に対応している",
    ],
    related: ["trusted-advisor", "cost-tools"],
  },
  {
    id: "shared-responsibility", term: "責任共有モデル / AWS Artifact", category: "セキュリティ",
    summary: "セキュリティの責任を AWS と利用者で分け合う考え方。AWS はクラウド「の」セキュリティ、利用者はクラウド「の中」のセキュリティを担当する。",
    points: [
      "AWS の責任: データセンターなどの物理設備、ハードウェア、ハイパーバイザー、マネージドサービスの基盤（RDS なら DB が動く OS のパッチ適用など）",
      "利用者の責任: データの保護と暗号化、IAM によるアクセス制御、セキュリティグループの設定、EC2 の OS のパッチ適用など",
      "AWS Artifact: SOC レポートや ISO 認証など、AWS の監査レポートやコンプライアンス関連の契約をダウンロードできるポータル",
    ],
    related: ["iam", "config", "inspector"],
  },
  {
    id: "s3-object-lock", term: "S3 のデータ保護（バージョニング / MFA Delete / Object Lock）", category: "ストレージ",
    summary: "S3 のオブジェクトを、誤った上書きや削除、不正な削除から守るための機能。",
    points: [
      "バージョニング: 上書きや削除をしても、以前のバージョンが残る。削除すると削除マーカーが付き、以前のバージョンは復元できる",
      "MFA Delete: バージョンの完全な削除や、バージョニングの状態の変更に MFA を必須にする",
      "Object Lock（WORM）: 保持期間中は削除・上書きを禁止する。ガバナンスモードは特別な権限があれば解除できる。コンプライアンスモードはルートユーザーでも解除できない",
      "リーガルホールド: 期限を決めずに保持する。S3 Glacier のボールトロックは、ボールトのポリシーを固定して変更できなくする",
    ],
    related: ["s3", "s3-storage-class", "backup"],
  },
  {
    id: "dynamodb-global-tables", term: "DynamoDB のグローバルテーブル / PITR / TTL", category: "データベース",
    summary: "DynamoDB で複数リージョンへの展開、過去の状態への復元、期限切れデータの自動削除をするための機能。",
    points: [
      "グローバルテーブル: 複数のリージョンのテーブルを自動でレプリケーションし、どのリージョンでも読み書きできる（マルチアクティブ）。同じ項目が同時に更新されたときは、最後に書き込んだ方が優先される",
      "ポイントインタイムリカバリ（PITR）: 過去 35 日間の任意の時点の状態を、新しいテーブルとして復元できる",
      "TTL: 項目ごとに期限を決めておくと、期限切れの項目が自動で削除される。削除に書き込み容量は使わないので、セッション情報などの整理に向く",
    ],
    related: ["dynamodb", "backup", "route53"],
  },
  {
    id: "xray", term: "AWS X-Ray", category: "管理・監視",
    summary: "分散アプリケーションのリクエストを追跡（トレース）して、各サービスを通る流れや、遅延・エラーの原因を調べるサービス。",
    points: [
      "リクエストが API Gateway → Lambda → DynamoDB のように複数のサービスを通る様子を、サービスマップで見られる",
      "どこで時間がかかっているか、どこでエラーが出ているかを、リクエスト単位で調べられる",
      "使い分け: CloudWatch はメトリクスとログとアラーム / CloudTrail は API 呼び出しの記録 / X-Ray はリクエストのトレース",
    ],
    related: ["cloudwatch", "cloudtrail", "lambda"],
  },
  {
    id: "gateway-load-balancer", term: "Gateway Load Balancer", category: "ネットワーク",
    summary: "ファイアウォールや侵入検知などのサードパーティ製仮想アプライアンスを、透過的に展開して負荷分散・スケールするためのロードバランサー。",
    points: [
      "レイヤー 3（IP）で動き、GENEVE というプロトコル（ポート 6081）でトラフィックをアプライアンスに渡す",
      "Gateway Load Balancer エンドポイント（PrivateLink ベース）を経由して、別の VPC のトラフィックも検査できる",
      "「サードパーティのファイアウォールで全トラフィックを検査し、台数も増減したい」→ Gateway Load Balancer",
    ],
    related: ["elb", "vpc-endpoint", "network-firewall"],
  },
  {
    id: "app-runner-lightsail", term: "AWS App Runner / Amazon Lightsail", category: "コンピューティング",
    summary: "設定を少なくして手軽に使える、アプリケーション実行のサービス。App Runner はコンテナの Web アプリ向け、Lightsail は小規模な用途向け。",
    points: [
      "App Runner: コンテナイメージやソースコードを指定するだけで、ロードバランシング、TLS、オートスケールを含めて Web アプリや API を実行できる",
      "Lightsail: 仮想サーバー、ストレージ、静的 IP、データベースなどをまとめて、固定の月額料金で提供する。個人のサイトや小規模なアプリ、開発環境向け",
      "細かい制御が必要なら ECS / EKS / EC2、手軽さを優先するなら App Runner や Elastic Beanstalk",
    ],
    related: ["ecs-fargate", "elastic-beanstalk", "ec2"],
  },
  {
    id: "cicd", term: "CI/CD サービス（CodePipeline / CodeBuild / CodeDeploy）", category: "管理・監視",
    summary: "コードの変更から、ビルド、テスト、デプロイまでを自動化するサービス群。",
    points: [
      "CodePipeline: ソース・ビルド・テスト・デプロイの各段階をつないで、パイプラインとして自動化する",
      "CodeBuild: サーバーの管理なしで、ビルドやテストを実行する。使った分だけの料金",
      "CodeDeploy: EC2、オンプレミスのサーバー、Lambda、ECS へのデプロイを自動化する。インプレースやブルー/グリーンで展開できる",
    ],
    related: ["elastic-beanstalk", "cloudformation", "ecs-fargate"],
  },
  {
    id: "ses", term: "Amazon SES", category: "アプリケーション統合",
    summary: "メールの送信（と受信）をするためのサービス。サーバーを管理せずに、自社のドメインから大量のメールを送れる。",
    points: [
      "HTML メールにも対応し、確認メールや請求書、マーケティングのメールなどの送信に使う。送った分だけの料金",
      "送信元のドメインやメールアドレスを検証する。SPF / DKIM の設定で、なりすましと思われにくくできる",
      "SNS との違い: SNS の E メールは、購読者が確認した宛先に通知を送る仕組み。顧客向けの HTML メールの配信は SES",
    ],
    related: ["sns", "lambda", "s3"],
  },

  // ===== 追加分（7） =====
  {
    id: "lambda-concurrency", term: "Lambda の同時実行（予約済み / プロビジョニング済み）", category: "コンピューティング",
    summary: "Lambda 関数が同時にいくつ実行できるかを制御する設定。リージョンごとにアカウント全体の上限がある。",
    points: [
      "予約済み同時実行: その関数のために同時実行数を確保し、同時に上限としても働く（ほかの関数に使い切られない / 使いすぎない）",
      "プロビジョニングされた同時実行: 実行環境を事前に初期化して待機させ、コールドスタートを防ぐ（追加料金がかかる）",
      "上限を超えたリクエストはスロットリング（429 エラー）される。非同期呼び出しでは自動で再試行される",
    ],
    related: ["lambda"],
  },
  {
    id: "graviton", term: "AWS Graviton", category: "コンピューティング",
    summary: "AWS が独自に設計した Arm ベースのプロセッサ。同じクラスの x86 インスタンスより価格性能比が高い。",
    points: [
      "インスタンスタイプの名前に g が付く（例: m7g、c7g、r7g）。Lambda・Fargate・RDS・ElastiCache などでも選べる",
      "同等の x86 インスタンスより最大 40% 価格性能比がよい（AWS の公表値）。アプリが Arm（arm64）で動くことが前提",
    ],
    related: ["ec2", "lambda", "cost-tools"],
  },
  {
    id: "s3-express", term: "S3 Express One Zone", category: "ストレージ",
    summary: "1 つの AZ にデータを置くことで、1 桁ミリ秒の安定したレイテンシーを実現する高性能な S3 のストレージクラス。",
    points: [
      "ディレクトリバケットという専用の種類のバケットを使う。コンピューティングと同じ AZ に置くと最も速い",
      "用途: 機械学習の学習データ、分析の一時データなど、頻繁にアクセスするデータ。1 つの AZ にしか保存されないので、AZ の障害には弱い",
    ],
    related: ["s3", "s3-storage-class"],
  },
  {
    id: "s3-encryption", term: "S3 の暗号化方式（SSE-S3 / SSE-KMS / DSSE-KMS / SSE-C / クライアント側）", category: "セキュリティ",
    summary: "S3 に保存するデータを暗号化する方法の種類。キーを誰が管理するか、キーの使用を監査できるかが違う。",
    points: [
      "SSE-S3: S3 が管理するキーで暗号化する（デフォルト）。追加の設定も料金も不要",
      "SSE-KMS: KMS のキーで暗号化する。キーポリシーで使える人を分けられ、キーの使用は CloudTrail に記録される。S3 バケットキーを有効にすると KMS のリクエスト料金を大きく減らせる",
      "DSSE-KMS: KMS のキーで 2 重に暗号化する（規制の要件向け） / SSE-C: 利用者が用意したキーをリクエストごとに渡す（AWS はキーを保存しない）",
      "クライアント側の暗号化: アップロードする前に、アプリケーション側で暗号化する",
    ],
    related: ["s3", "kms", "kms-multi-region"],
  },
  {
    id: "kms-multi-region", term: "KMS マルチリージョンキー", category: "セキュリティ",
    summary: "同じキー ID とキーマテリアルを持つ KMS のキーを、複数のリージョンに作る機能。",
    points: [
      "あるリージョンで暗号化したデータを、別のリージョンで、そのリージョンのキーを使って復号できる（リージョンをまたいで KMS を呼び出さなくてよい）",
      "用途: クライアント側の暗号化をしたデータのリージョン間コピー、DR、DynamoDB グローバルテーブルなど",
      "各リージョンのキーは独立したリソースで、キーポリシーもそれぞれに設定する",
    ],
    related: ["kms", "s3-encryption", "dynamodb-global-tables"],
  },
  {
    id: "sqs-advanced", term: "SQS の設定（可視性タイムアウト / ロングポーリング / 遅延キュー）", category: "アプリケーション統合",
    summary: "SQS のメッセージの受け取り方や、処理中の扱いを調整する設定。",
    points: [
      "可視性タイムアウト: 受け取ったメッセージを、ほかのコンシューマーから見えなくする時間（デフォルト 30 秒、最大 12 時間）。処理時間より短いと、同じメッセージが二重に処理される",
      "ロングポーリング: メッセージが届くまで最大 20 秒待ってから応答する。空の応答が減り、API の呼び出し回数とコストを減らせる",
      "遅延キュー: メッセージを送ってから、受け取れるようになるまでの時間を遅らせる（最大 15 分）",
    ],
    related: ["sqs", "lambda"],
  },
  {
    id: "resilience-fis", term: "AWS Fault Injection Service / Resilience Hub", category: "管理・監視",
    summary: "システムが障害に耐えられるかを、実際に試したり評価したりするためのサービス。",
    points: [
      "Fault Injection Service（FIS）: EC2 の停止、AZ の障害、API のエラーなどを意図的に起こし、システムの動きを確かめる（カオスエンジニアリング）。停止条件を決めて安全に実験できる",
      "Resilience Hub: アプリケーションの構成を分析し、目標の RTO / RPO を満たせるかを評価して、改善案を示す",
    ],
    related: ["backup", "asg", "cloudwatch"],
  },
  // ===== 使い分け（「どれを選ぶか」で迷いやすいものの整理） =====
  {
    id: "storage-selection", term: "ストレージの使い分け（EBS / EFS / FSx / S3 / インスタンスストア）", category: "ストレージ",
    summary: "ストレージは、ブロック・ファイル・オブジェクトの 3 種類に分かれる。「何にどう使うか」で選ぶ。",
    points: [
      "EBS（ブロック）: 1 台の EC2 につなぐディスク。OS や DB 向け。1 つの AZ の中だけ。io1 / io2 の Multi-Attach なら、同じ AZ の複数インスタンスにつなげる（クラスター対応のファイルシステムが必要）",
      "EFS（ファイル）: 複数の Linux インスタンスから同時に使える NFS。複数の AZ にまたがり、容量は自動で増減する",
      "FSx（ファイル）: Windows ファイルサーバー（SMB / AD 連携）、Lustre（HPC / S3 連携）、NetApp ONTAP（NFS・SMB・iSCSI）、OpenZFS から、要件に合うものを選ぶ",
      "S3（オブジェクト）: 容量の上限がなく、HTTP の API でアクセスする。静的サイト、データレイク、バックアップ向け。ファイルの一部の書き換えには向かない",
      "インスタンスストア: ホストに直結した一時的なディスク。とても速く、料金はインスタンスに含まれるが、停止・終了するとデータは消える",
    ],
    related: ["ebs", "efs", "fsx", "s3", "instance-store"],
  },
  {
    id: "db-selection", term: "データベースの選び方（要件 → サービス）", category: "データベース",
    summary: "データの形と、求められる性能で選ぶ。「〜したいなら X」の対応を覚えておくと選びやすい。",
    points: [
      "SQL・結合・トランザクションが必要 → RDS / Aurora。高い性能と可用性が要るなら Aurora が有力",
      "キーでの検索、ミリ秒の低遅延、規模の自動拡張、サーバーレス → DynamoDB",
      "読み取りの高速化 → ElastiCache（DynamoDB だけなら DAX）。データの耐久性が要るインメモリ DB → MemoryDB",
      "大量のデータの分析（OLAP）、データウェアハウス → Redshift",
      "関係をたどる検索（友達の友達など）→ Neptune（グラフ） / MongoDB 互換 → DocumentDB / Cassandra 互換 → Keyspaces",
    ],
    related: ["rds", "aurora", "dynamodb", "elasticache", "redshift", "documentdb", "neptune", "keyspaces", "memorydb"],
  },
  {
    id: "messaging-selection", term: "メッセージングの使い分け（SQS / SNS / EventBridge / Amazon MQ）", category: "アプリケーション統合",
    summary: "システム同士をつなぐ仕組み。「受け手が取りに行く」のか「送り手が配る」のか、既存のアプリを移すのかで選ぶ。",
    points: [
      "SQS: キュー。受け手が取りに行く（プル）。処理の非同期化と、負荷の平準化。1 つのメッセージは、1 つのコンシューマーが処理する",
      "SNS: トピック。送り手が、多数の宛先に一斉に配る（プッシュ）。ファンアウト: SNS のトピックに、複数の SQS キューをつなぐと、各システムが独立して同じメッセージを処理できる",
      "EventBridge: イベントを、ルールの条件で振り分ける。AWS のサービスや SaaS のイベント、スケジュール実行にも使う",
      "Amazon MQ: 既存の ActiveMQ / RabbitMQ のアプリを、コードをほぼ変えずに移行する（JMS や AMQP などの標準プロトコル）",
      "Step Functions: 複数の処理の順序、分岐、リトライを管理する（ワークフロー）",
    ],
    related: ["sqs", "sns", "eventbridge", "amazon-mq", "step-functions"],
  },
  {
    id: "streaming-selection", term: "ストリーミングの使い分け（Kinesis Data Streams / Data Firehose / MSK）", category: "分析",
    summary: "連続して届くデータの取り込みと処理。「自分で処理を書くか」「配信先まで任せるか」「Kafka を使うか」で選ぶ。",
    points: [
      "Kinesis Data Streams: リアルタイムの取り込み。シャード（またはオンデマンドモード）で容量を管理し、独自のコンシューマーで処理する。保持期間は 24 時間〜365 日",
      "拡張ファンアウト: コンシューマーごとに専用のスループット（シャードあたり 2 MB/秒）を割り当てる。複数のアプリが同じストリームを読んで遅くなるときに使う",
      "Amazon Data Firehose（旧 Kinesis Data Firehose）: S3 / Redshift / OpenSearch などへ、ほぼリアルタイムで自動配信する。シャードの管理もコンシューマーのコードも不要",
      "Amazon MSK: マネージドの Apache Kafka。既存の Kafka のアプリを、そのまま移行したいとき",
      "Amazon Managed Service for Apache Flink（旧 Kinesis Data Analytics）: ストリームのデータを、リアルタイムに分析する",
    ],
    related: ["kinesis", "s3", "opensearch"],
  },
  {
    id: "network-selection", term: "VPC のつなぎ方の使い分け（ピアリング / Transit Gateway / PrivateLink / 共有 VPC）", category: "ネットワーク",
    summary: "VPC やアカウントをつなぐ方法は複数ある。「つなぐ数」「公開する範囲」「CIDR の重複」で選ぶ。",
    points: [
      "VPC ピアリング: 2 つの VPC を 1 対 1 でつなぐ。推移的ではない（A-B と B-C をつないでも、A-C は通信できない）。CIDR が重複していると使えない",
      "Transit Gateway: 多数の VPC やオンプレミスを、ハブ&スポークでつなぐ。推移的なルーティングができる。CIDR の重複は不可",
      "PrivateLink（VPC エンドポイント）: 特定のサービスだけを、別の VPC やアカウントに、インターネットを経由せず公開する。CIDR が重複していても使える",
      "共有 VPC（AWS RAM）: 同じ組織内で、サブネットを他のアカウントに共有する。ネットワークの管理を、所有者のアカウントに集約できる",
      "オンプレミスとの接続: VPN（すぐに使える、暗号化）/ Direct Connect（専用線、安定した帯域）",
    ],
    related: ["vpc", "transit-gateway", "vpc-endpoint", "ram", "vpn", "direct-connect"],
  },
  {
    id: "ec2-purchase", term: "EC2 の購入オプションの使い分け", category: "コスト管理",
    summary: "「使い方がどれだけ確実か」「容量の確保が要るか」「ライセンスがあるか」で選ぶ。",
    points: [
      "オンデマンド: 使った分だけ。短期、予測できない、初めてのワークロード",
      "Compute Savings Plans: 1 年または 3 年の使用量を約束する。リージョン、インスタンスファミリー、OS が変わっても適用され、Fargate と Lambda にも適用される。EC2 Instance Savings Plans / Standard RI は、ファミリー（とリージョン）を固定する代わりに、割引率が高い",
      "スポット: 最大 90% 割引だが、中断される。バッチやステートレスな処理向け",
      "オンデマンドキャパシティ予約: 特定の AZ で、容量を確保する。長期の契約は不要。割引はないが、Savings Plans と組み合わせられる",
      "Dedicated Hosts: 物理サーバーを専有し、ソケット数やコア数が見える。ソケット / コア単位のライセンスの持ち込み（BYOL）向け。Dedicated Instances は、ハードウェアは専有だが、ホストの可視性や配置の制御はない",
    ],
    related: ["ec2", "savings-plans"],
  },
  {
    id: "rds-availability", term: "RDS / Aurora の可用性と読み取りの拡張", category: "データベース",
    summary: "「障害に備える」のか「読み取りの負荷を分散する」のかで、使う機能が違う。",
    points: [
      "Multi-AZ インスタンス: 別の AZ にスタンバイを置き、同期でレプリケーションする。障害時は自動でフェイルオーバーする。スタンバイは読み取りに使えない",
      "Multi-AZ DB クラスター: 3 つの AZ に、読み取りができる 2 つのスタンバイを置く。フェイルオーバーが速く、読み取りの負荷も分散できる（RDS for MySQL / PostgreSQL）",
      "リードレプリカ: 非同期でレプリケーションする。読み取りの負荷の分散に使う。別のリージョンにも作れる。昇格させれば、独立した DB になる",
      "Aurora: ストレージは 3 つの AZ に 6 つのコピー。最大 15 のレプリカが、読み取りとフェイルオーバーの両方を担う。Aurora Global Database は、複数のリージョンへ低遅延でレプリケーションする",
      "「障害対策」なら Multi-AZ、「読み取りの負荷」ならリードレプリカ。両方必要なら組み合わせる",
    ],
    related: ["rds", "aurora", "rds-proxy"],
  },
  {
    id: "compute-selection", term: "コンピューティングの選び方（EC2 / Lambda / コンテナ）", category: "コンピューティング",
    summary: "「どこまで自分で管理したいか」で選ぶ。管理が少ないほど手軽だが、細かい制御はできなくなる。",
    points: [
      "EC2: OS レベルの制御、特殊な要件、長時間の実行。管理することは最も多い",
      "Lambda: イベント駆動の、短い処理（最大 15 分）。サーバー管理なしで、使った分だけの料金",
      "ECS: AWS のコンテナの実行環境。EKS: Kubernetes。既存の Kubernetes のアプリやマニフェストを、そのまま使いたいときは EKS",
      "Fargate: ECS / EKS のノード（サーバー）の管理が要らなくなる起動タイプ",
      "Elastic Beanstalk: コードを上げるだけで Web アプリを展開する。App Runner: コンテナやソースコードから Web アプリを、さらに手軽に実行する。AWS Batch: 大量のバッチジョブ",
    ],
    related: ["ec2", "lambda", "ecs-fargate", "eks", "elastic-beanstalk", "app-runner-lightsail", "aws-batch"],
  },
  {
    id: "security-selection", term: "セキュリティと監査サービスの使い分け", category: "セキュリティ",
    summary: "名前が似ていて迷いやすい。「何を見つけるか」「何を記録するか」で整理する。",
    points: [
      "GuardDuty: 脅威の検出（不審な通信、API 呼び出し、マルウェアなど）。ログを分析するので、エージェントは不要",
      "Inspector: EC2 / ECR のイメージ / Lambda の脆弱性のスキャン",
      "Macie: S3 の中の機密データ（個人情報など）の検出",
      "Security Hub: 複数のサービスやアカウントの検出結果を集約し、セキュリティ基準（CIS など）への準拠も確認する。Detective: 検出結果の原因を調べる（関係するリソースの動きを可視化する）",
      "記録系: CloudTrail は「誰が、いつ、どの API を呼んだか」/ Config は「リソースの設定が、どう変わったか、ルールに合っているか」/ Access Analyzer は「意図しない外部への公開」",
    ],
    related: ["guardduty", "inspector", "macie", "security-hub", "detective", "config", "cloudtrail", "access-analyzer"],
  },
  {
    id: "global-delivery", term: "グローバル配信の使い分け（CloudFront / Global Accelerator / Transfer Acceleration）", category: "ネットワーク",
    summary: "離れた場所のユーザーとの通信を速くする方法。「何を、どのプロトコルで」運ぶかで選ぶ。",
    points: [
      "CloudFront: HTTP / HTTPS のコンテンツを、エッジにキャッシュして配信する。静的なコンテンツにも動的なコンテンツにも使う",
      "Global Accelerator: エッジから、AWS のネットワーク経由でアプリにつなぐ。固定のエニーキャスト IP が 2 つ付く。キャッシュはしない。TCP / UDP に対応し、障害時は速やかに別のエンドポイントへ切り替える（ゲーム、IoT、固定 IP が必要なとき）",
      "S3 Transfer Acceleration: 遠くのクライアントから S3 へのアップロードを速くする",
      "Route 53 のレイテンシールーティング: DNS で、遅延が最も小さいリージョンへ振り分ける。通信の経路そのものは変わらない",
    ],
    related: ["cloudfront", "global-accelerator", "s3", "route53"],
  },
  {
    id: "migration-selection", term: "移行・転送サービスの使い分け", category: "移行・転送",
    summary: "「何を」「どうやって」運ぶかで選ぶ。ファイル、データベース、サーバーで、使うサービスが違う。",
    points: [
      "DataSync: ネットワーク経由で、オンプレミスのファイルを S3 / EFS / FSx に、大量に、定期的に転送する",
      "Snow Family（Snowball Edge など）: 回線が細くて、ネットワーク経由では間に合わない大量のデータを、物理的なデバイスで運ぶ",
      "Transfer Family: SFTP / FTPS / FTP で、S3 や EFS にデータを受け渡す。既存の FTP クライアントを変えずに使える",
      "Storage Gateway: オンプレミスから、クラウドのストレージを、ファイル・ボリューム・テープとして使う（ハイブリッド）",
      "DMS: データベースの移行（異なるエンジン間は、スキーマ変換ツールと組み合わせる）/ Application Migration Service（MGN）: サーバーを、そのまま EC2 へ移行する（リフト&シフト）",
    ],
    related: ["snow-family", "transfer-family", "storage-gateway", "dms", "drs"],
  },
];
