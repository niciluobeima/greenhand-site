/* =====================================================
   GREENHAND · 产品数据源（全站唯一数据源）
   修改产品信息只需编辑此文件
   ===================================================== */
window.PRODUCTS = [
  {
    id: "th-01",
    slug: "th-01",
    name: "TH-01 温湿度监测仪",
    shortName: "TH-01",
    tagline: "RS-485 / Modbus RTU 工业级温湿度监测",
    desc: "RS-485 / Modbus RTU 输出，支持 1–8 路传感器，适用于仓储、机房、农业环境监测。",
    fullDesc: "TH-01 是一款面向工业与准工业场景的温湿度监测仪。采用高精度数字传感器，支持 RS-485 总线（Modbus RTU 协议），可挂载 1–8 路探头，广泛应用于仓储、机房、冷链、农业大棚等需要长期稳定监测的环境。整机经过温度补偿校准，并提供工业级（宽温 / 高防护）与定制版本，可对接公司规格体系。",
    price: 129,
    unit: "台",
    tags: ["热销", "工业级可选"],
    tagsClass: ["green", "green"],
    category: "环境监测",
    categoryClass: "p1",
    imageClass: "p1",
    chipClass: "",
    features: [
      "RS-485 总线，标准 Modbus RTU 协议",
      "支持 1–8 路数字温湿度探头",
      "温度精度 ±0.3°C，湿度精度 ±2%RH",
      "宽压供电可选（12–24V）",
      "支持批量定制与公司规格对接"
    ],
    spec: [
      { k: "温度量程", v: "-20 ~ 60°C（基础版）/ -40 ~ 85°C（工业版）" },
      { k: "温度精度", v: "±0.3°C（典型）" },
      { k: "湿度量程", v: "0 ~ 100%RH" },
      { k: "湿度精度", v: "±2%RH（典型）" },
      { k: "传感器数量", v: "1 / 4 / 8 路可选" },
      { k: "通讯接口", v: "RS-485（Modbus RTU）" },
      { k: "供电方式", v: "5V USB / 12–24V 宽压可选" },
      { k: "防护等级", v: "IP30（基础版）/ IP65（工业版）" },
      { k: "工作温度", v: "-20 ~ 60°C / -40 ~ 85°C" },
      { k: "尺寸", v: "92 × 58 × 24 mm" },
      { k: "认证", v: "CE / FCC（送检中）" },
      { k: "保修", v: "12 个月" }
    ],
    docs: [
      { name: "TH-01 产品说明书", type: "PDF", size: "2.4 MB", icon: "📄" },
      { name: "Modbus 寄存器表", type: "PDF", size: "860 KB", icon: "🧮" },
      { name: "示例固件（C51）", type: "ZIP", size: "4.1 MB", icon: "⚙️" },
      { name: "示例代码（Python）", type: "ZIP", size: "1.2 MB", icon: "🐍" }
    ],
    related: ["daq-4", "th-log"]
  },
  {
    id: "daq-4",
    slug: "daq-4",
    name: "DAQ-4 多路采集器",
    shortName: "DAQ-4",
    tagline: "4 通道模拟量采集 · TTL UART JSON 输出",
    desc: "4 通道模拟量采集，支持多种传感器接入，TTL UART 输出 JSON，便于快速集成。",
    fullDesc: "DAQ-4 是一款轻量级多通道数据采集器，内置 4 路模拟量输入，可接入温度、湿度、压力、光照等多种传感器。数据以 JSON 格式通过 TTL UART 输出，非常适合 MCU、树莓派或网关设备直接解析，是二次开发与原型验证的理想选择。",
    price: 189,
    unit: "台",
    tags: ["可定制", "二次开发友好"],
    tagsClass: ["warm", "blue"],
    category: "数据采集",
    categoryClass: "p2",
    imageClass: "p2",
    chipClass: "pc-2",
    features: [
      "4 通道模拟量输入（0–3.3V / 4–20mA 可选）",
      "TTL UART 输出 JSON 数据",
      "支持多种传感器接入",
      "板载校准参数存储",
      "适合 MCU / 树莓派 / 网关二次开发"
    ],
    spec: [
      { k: "模拟输入", v: "4 通道" },
      { k: "输入类型", v: "0–3.3V 电压 / 4–20mA 电流（跳线可选）" },
      { k: "ADC 分辨率", v: "16 bit" },
      { k: "采样率", v: "10 Hz（默认，可配置至 100 Hz）" },
      { k: "数据输出", v: "TTL UART，JSON 格式" },
      { k: "波特率", v: "9600 / 115200 可选" },
      { k: "供电", v: "5V DC（Micro USB / 排针）" },
      { k: "工作温度", v: "-20 ~ 70°C" },
      { k: "尺寸", v: "65 × 45 × 15 mm" },
      { k: "保修", v: "12 个月" }
    ],
    docs: [
      { name: "DAQ-4 产品说明书", type: "PDF", size: "1.8 MB", icon: "📄" },
      { name: "JSON 数据格式说明", type: "PDF", size: "420 KB", icon: "🧾" },
      { name: "示例代码（Python）", type: "ZIP", size: "980 KB", icon: "🐍" },
      { name: "示例代码（Arduino）", type: "ZIP", size: "760 KB", icon: "💡" }
    ],
    related: ["th-01", "th-log"]
  },
  {
    id: "th-log",
    slug: "th-log",
    name: "TH-Log 温湿度记录仪",
    shortName: "TH-Log",
    tagline: "USB 直连免驱 · 本地记录 + 曲线导出",
    desc: "USB 直连免驱，本地记录 + 曲线导出，适合运输过程与实验室环境验证。",
    fullDesc: "TH-Log 是一款便携式温湿度记录仪，USB 直连免驱，即插即用。内置存储可记录数万条数据，配合配套软件可查看实时曲线、导出 CSV 报告，广泛应用于冷链运输、实验室验证、仓储巡检等场景。",
    price: 99,
    unit: "台",
    tags: ["便携", "USB"],
    tagsClass: ["blue", "green"],
    category: "环境监测",
    categoryClass: "p3",
    imageClass: "p3",
    chipClass: "pc-3",
    features: [
      "USB 直连免驱，即插即用",
      "内置存储，可记录 5 万条数据",
      "配套软件实时曲线与 CSV 导出",
      "电池供电，续航 30 天",
      "适合冷链运输与实验室验证"
    ],
    spec: [
      { k: "温度量程", v: "-30 ~ 70°C" },
      { k: "温度精度", v: "±0.5°C" },
      { k: "湿度量程", v: "0 ~ 100%RH" },
      { k: "湿度精度", v: "±3%RH" },
      { k: "存储容量", v: "50,000 条记录" },
      { k: "记录间隔", v: "1 秒 ~ 24 小时可配置" },
      { k: "接口", v: "USB Type-C（免驱）" },
      { k: "电池", v: "内置锂电池，续航约 30 天" },
      { k: "尺寸", v: "78 × 32 × 18 mm" },
      { k: "保修", v: "12 个月" }
    ],
    docs: [
      { name: "TH-Log 产品说明书", type: "PDF", size: "1.5 MB", icon: "📄" },
      { name: "配套软件（Windows）", type: "ZIP", size: "8.6 MB", icon: "🖥" },
      { name: "CSV 数据格式说明", type: "PDF", size: "300 KB", icon: "🧾" }
    ],
    related: ["th-01", "daq-4"]
  },
  {
    id: "iot-gw",
    slug: "iot-gw",
    name: "IoT-GW 数据网关",
    shortName: "IoT-GW",
    tagline: "多设备汇聚 · 以太网 / Wi-Fi 上云",
    desc: "汇聚多路 RS-485 设备数据，通过以太网或 Wi-Fi 上云，支持 MQTT / HTTP 推送。",
    fullDesc: "IoT-GW 是一款轻量级物联网数据网关，可汇聚多路 RS-485 总线上的温湿度、采集器等设备数据，通过以太网或 Wi-Fi 将数据推送至云端服务器或平台（支持 MQTT / HTTP）。是构建多点监测网络的核心组件，支持与 TH-01、DAQ-4 无缝配合。",
    price: 299,
    unit: "台",
    tags: ["联网", "MQTT"],
    tagsClass: ["green", "blue"],
    category: "数据采集",
    categoryClass: "p4",
    imageClass: "p4",
    chipClass: "pc-4",
    features: [
      "汇聚多路 RS-485 设备数据",
      "以太网 / Wi-Fi 双模联网",
      "支持 MQTT / HTTP 数据推送",
      "本地缓存，断网续传",
      "与 TH-01 / DAQ-4 无缝配合"
    ],
    spec: [
      { k: "RS-485 接口", v: "2 路（最多挂载 64 个从站）" },
      { k: "以太网", v: "10/100M RJ45" },
      { k: "Wi-Fi", v: "2.4GHz 802.11 b/g/n" },
      { k: "协议", v: "MQTT / HTTP POST" },
      { k: "数据格式", v: "JSON" },
      { k: "本地缓存", v: "16 MB，断网自动续传" },
      { k: "供电", v: "12–24V 宽压 / 5V USB" },
      { k: "工作温度", v: "-20 ~ 70°C" },
      { k: "尺寸", v: "110 × 75 × 28 mm" },
      { k: "保修", v: "12 个月" }
    ],
    docs: [
      { name: "IoT-GW 产品说明书", type: "PDF", size: "2.1 MB", icon: "📄" },
      { name: "MQTT 接入文档", type: "PDF", size: "680 KB", icon: "🔗" },
      { name: "网桥配置示例", type: "ZIP", size: "540 KB", icon: "⚙️" }
    ],
    related: ["th-01", "daq-4"]
  }
];

/* 分类元数据 */
window.CATEGORIES = {
  "全部": "all",
  "环境监测": "env",
  "数据采集": "daq"
};

/* 工具函数：根据 slug 查找产品 */
window.findProduct = function(slug) {
  return window.PRODUCTS.find(p => p.slug === slug) || null;
};