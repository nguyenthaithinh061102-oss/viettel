export type LegalSection = {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  numbered?: string[];
  /** Extra paragraphs after bullets/numbered lists */
  paragraphsAfter?: string[];
};

export type LegalPage = {
  slug: string;
  href: string;
  title: string;
  description: string;
  sections: LegalSection[];
};

export const aboutNav = [
  {
    title: "Giới thiệu",
    href: "/gioi-thieu",
  },
] as const;

export const policyNav = [
  {
    title: "Chính sách bảo mật",
    href: "/chinh-sach-bao-mat",
  },
  {
    title: "Chính sách cookie",
    href: "/chinh-sach-cookie",
  },
  {
    title: "Điều khoản sử dụng",
    href: "/dieu-khoan-su-dung",
  },
  {
    title: "Chính sách thanh toán",
    href: "/chinh-sach-thanh-toan",
  },
] as const;

export const aboutPage: LegalPage = {
  slug: "gioi-thieu",
  href: "/gioi-thieu",
  title: "Giới thiệu",
  description:
    "Lapdatwifiviettelgiare.com hỗ trợ tìm hiểu, tư vấn và đăng ký lắp đặt Internet, WiFi, truyền hình và camera Viettel — kênh tư vấn, không phải website chính thức của Tập đoàn Viettel.",
  sections: [
    {
      paragraphs: [
        "Lapdatwifiviettelgiare.com là website hỗ trợ khách hàng tìm hiểu, tư vấn và đăng ký lắp đặt dịch vụ Internet cáp quang, WiFi, truyền hình và camera Viettel. Chúng tôi cung cấp thông tin gói cước, hỗ trợ kiểm tra hạ tầng tại địa chỉ lắp đặt và kết nối khách hàng với đơn vị cung cấp dịch vụ.",
      ],
    },
    {
      heading: "Thông tin người phụ trách",
      paragraphs: [
        "Người phụ trách tư vấn và tiếp nhận yêu cầu đăng ký: Nguyễn Thị Thái Hoàng, đối tác kinh doanh theo hợp đồng hợp tác kinh doanh với Công ty TNHH Một thành viên Dịch vụ và Thương mại Viettelpost.",
        "Website là kênh tư vấn và hỗ trợ đăng ký dịch vụ, không phải website chính thức của Tập đoàn Công nghiệp – Viễn thông Quân đội (Viettel). Dịch vụ viễn thông do Viettel hoặc đơn vị cung cấp dịch vụ thuộc hệ thống Viettel thực hiện theo hợp đồng được ký với khách hàng.",
      ],
    },
    {
      heading: "Chúng tôi hỗ trợ những gì?",
      bullets: [
        "Tư vấn gói Internet, truyền hình và camera phù hợp với nhu cầu sử dụng của hộ gia đình, cá nhân và doanh nghiệp.",
        "Tiếp nhận địa chỉ đăng ký để phối hợp kiểm tra khả năng cung cấp dịch vụ.",
        "Thông tin về giá cước, phí hòa mạng, thiết bị, điều kiện và thời hạn ưu đãi áp dụng.",
        "Hỗ trợ kết nối và phối hợp với đơn vị cung cấp để đăng ký, hẹn lịch lắp đặt và giải đáp thắc mắc.",
      ],
    },
    {
      heading: "Quy trình đăng ký",
      numbered: [
        "Khách hàng liên hệ qua điện thoại, Zalo hoặc gửi biểu mẫu tư vấn trên website.",
        "Người phụ trách xác nhận nhu cầu, địa chỉ lắp đặt và kiểm tra hạ tầng.",
        "Khách hàng được thông tin về gói cước, chi phí, thiết bị và các điều kiện liên quan trước khi quyết định đăng ký.",
        "Khách hàng hoàn tất thủ tục và ký hợp đồng dịch vụ với đơn vị Viettel có thẩm quyền; lịch lắp đặt được xác nhận theo tình trạng hạ tầng.",
      ],
    },
    {
      heading: "Liên hệ",
      paragraphs: [
        "Nguyễn Thị Thái Hoàng",
        "Hotline/Zalo tư vấn: 0978 040 606",
        "Email liên hệ: nguyenthanhtam2607@gmail.com",
        "Chúng tôi tiếp nhận yêu cầu tư vấn qua website. Phạm vi phục vụ và khả năng lắp đặt được xác nhận theo từng địa chỉ. Giá cước, ưu đãi, thiết bị và thời gian thi công phụ thuộc vào chính sách cung cấp dịch vụ hiện hành.",
      ],
    },
  ],
};

export const privacyPolicyPage: LegalPage = {
  slug: "chinh-sach-bao-mat",
  href: "/chinh-sach-bao-mat",
  title: "Chính sách bảo mật thông tin",
  description:
    "Cách website lapdatwifiviettelgiare.com tiếp nhận, sử dụng, lưu trữ, chia sẻ và bảo vệ thông tin cá nhân khi bạn truy cập hoặc gửi yêu cầu tư vấn.",
  sections: [
    {
      paragraphs: [
        "Chính sách này giải thích cách website lapdatwifiviettelgiare.com tiếp nhận, sử dụng, lưu trữ, chia sẻ và bảo vệ thông tin cá nhân của bạn khi truy cập website hoặc gửi yêu cầu tư vấn. Trong chính sách này, “chúng tôi” là bên vận hành kênh tư vấn, do bà Nguyễn Thị Thái Hoàng phụ trách; “bạn” là người truy cập hoặc gửi yêu cầu đăng ký dịch vụ.",
      ],
    },
    {
      heading: "1. Thông tin được thu thập",
      paragraphs: [
        "Khi bạn tự nguyện gửi yêu cầu tư vấn qua form, điện thoại hoặc Zalo, chúng tôi có thể tiếp nhận họ và tên, số điện thoại, email (nếu bạn cung cấp), địa chỉ hoặc khu vực cần lắp đặt, nhu cầu sử dụng dịch vụ, thời gian liên hệ và nội dung trao đổi liên quan.",
        "Khi bạn truy cập website, hệ thống và các công cụ đo lường có thể ghi nhận dữ liệu kỹ thuật như địa chỉ IP, loại thiết bị và trình duyệt, hệ điều hành, trang truy cập, nguồn truy cập, thời gian tương tác, sự kiện gửi biểu mẫu hoặc nhấp nút liên hệ, tùy cấu hình cookie và lựa chọn của bạn.",
        "Biểu mẫu tư vấn không yêu cầu mật khẩu, mã OTP, số tài khoản ngân hàng, thông tin thẻ thanh toán hoặc ảnh căn cước. Nếu hồ sơ đăng ký dịch vụ cần giấy tờ định danh, đơn vị cung cấp dịch vụ sẽ hướng dẫn riêng qua kênh có thẩm quyền. Không gửi các thông tin nhạy cảm trong ô ghi chú trên website.",
      ],
    },
    {
      heading: "2. Mục đích xử lý thông tin",
      bullets: [
        "Tiếp nhận yêu cầu, liên hệ tư vấn, xác nhận nhu cầu, kiểm tra hạ tầng và báo giá.",
        "Phối hợp với đơn vị cung cấp dịch vụ để xử lý hồ sơ đăng ký, hẹn lịch lắp đặt và hỗ trợ yêu cầu của khách hàng.",
        "Đo lường hiệu quả website và quảng cáo, phát hiện lỗi, ngăn chặn spam hoặc truy cập bất thường và cải thiện trải nghiệm.",
        "Giải quyết phản ánh, khiếu nại hoặc thực hiện nghĩa vụ theo quy định pháp luật.",
      ],
      paragraphs: [
        "Chúng tôi không sử dụng thông tin khách hàng để gửi quảng cáo ngoài phạm vi mục đích đã thông báo nếu chưa có căn cứ xử lý phù hợp. Việc đồng ý nhận thông tin tiếp thị không phải điều kiện để được tư vấn lắp đặt.",
      ],
    },
    {
      heading: "3. Sự đồng ý và cách xử lý",
      paragraphs: [
        "Trước khi gửi biểu mẫu, bạn được cung cấp thông tin về mục đích xử lý và được lựa chọn đồng ý. Bạn có thể từ chối hoặc rút lại sự đồng ý; nếu không cung cấp thông tin cần thiết cho việc tư vấn, chúng tôi có thể không đủ thông tin để liên hệ hoặc kiểm tra hạ tầng. Việc rút lại sự đồng ý không làm mất hiệu lực của hoạt động xử lý hợp pháp đã thực hiện trước đó.",
        "Trong trường hợp pháp luật cho phép hoặc yêu cầu xử lý thông tin không dựa trên sự đồng ý, chúng tôi chỉ xử lý theo phạm vi và căn cứ tương ứng.",
      ],
    },
    {
      heading: "4. Các bên có thể tiếp nhận thông tin",
      paragraphs: [
        "Thông tin chỉ được cung cấp trong phạm vi cần thiết cho mục đích đã nêu, có thể gồm:",
      ],
      bullets: [
        "Người phụ trách tư vấn và nhân sự được phân công tiếp nhận, hỗ trợ yêu cầu của bạn.",
        "Viettelpost, đơn vị cung cấp dịch vụ Viettel và nhân sự có thẩm quyền xử lý đăng ký, kiểm tra hạ tầng, lắp đặt hoặc chăm sóc khách hàng.",
        "Nhà cung cấp dịch vụ hosting, hệ thống biểu mẫu, bảo trì kỹ thuật, đo lường website và quảng cáo; các bên này tiếp nhận dữ liệu phù hợp với chức năng được sử dụng.",
        "Cơ quan có thẩm quyền khi có yêu cầu hợp pháp.",
      ],
      paragraphsAfter: [
        "Chúng tôi không bán dữ liệu liên hệ của khách hàng cho bên thứ ba. Việc chia sẻ thông tin nhằm phục vụ nhu cầu của bạn hoặc các mục đích đã được thông báo và phải tuân thủ quy định áp dụng.",
      ],
    },
    {
      heading: "5. Công cụ đo lường và xử lý dữ liệu ngoài Việt Nam",
      paragraphs: [
        "Website sử dụng Google Tag Manager để quản lý thẻ theo dõi, Google Analytics để đo lường tương tác và các công cụ đo lường chuyển đổi Google Ads để đánh giá hiệu quả quảng cáo. Dữ liệu kỹ thuật có thể được xử lý trên hạ tầng của các nhà cung cấp tại Việt Nam hoặc nước ngoài, tùy cấu hình dịch vụ. Các hoạt động chuyển dữ liệu ra nước ngoài, nếu phát sinh, phải được thực hiện theo yêu cầu pháp luật áp dụng.",
        "Thông tin định danh do bạn nhập như tên, số điện thoại, email và địa chỉ không được đưa vào URL hoặc truyền dưới dạng dữ liệu cá nhân thô qua các thẻ Analytics hoặc thẻ quảng cáo thông thường. Bạn có thể tìm hiểu cách Google xử lý dữ liệu tại Chính sách quyền riêng tư của Google.",
      ],
    },
    {
      heading: "6. Thời gian lưu trữ và bảo mật",
      paragraphs: [
        "Thông tin tư vấn được lưu trong thời gian cần thiết để xử lý yêu cầu, hoàn tất việc đăng ký hoặc hỗ trợ khách hàng, giải quyết phản ánh và thực hiện nghĩa vụ lưu trữ theo pháp luật. Khi mục đích xử lý kết thúc và không còn căn cứ cần lưu giữ, dữ liệu được xóa, hủy hoặc ẩn danh phù hợp. Thời hạn của dữ liệu đo lường và cookie phụ thuộc cấu hình dịch vụ được công bố trong Chính sách cookie.",
        "Chúng tôi áp dụng các biện pháp bảo vệ phù hợp với loại thông tin được xử lý, bao gồm kết nối HTTPS, phân quyền truy cập và hạn chế cung cấp dữ liệu cho người không có nhiệm vụ. Không có hệ thống trực tuyến nào đảm bảo an toàn tuyệt đối; khi phát hiện vấn đề bảo mật, chúng tôi sẽ xử lý và thông báo theo quy định áp dụng.",
      ],
    },
    {
      heading: "7. Quyền của bạn đối với dữ liệu cá nhân",
      paragraphs: [
        "Theo quy định pháp luật về bảo vệ dữ liệu cá nhân, bạn có quyền được biết về hoạt động xử lý, đồng ý hoặc từ chối, rút lại sự đồng ý, xem và yêu cầu sửa thông tin; yêu cầu cung cấp, xóa, hạn chế hoặc phản đối việc xử lý; và thực hiện các quyền khiếu nại, tố cáo, khởi kiện hoặc yêu cầu bồi thường theo quy định.",
        "Để thực hiện quyền, vui lòng liên hệ số 0978 040 606 hoặc email nguyenthanhtam2607@gmail.com, nêu rõ yêu cầu và thông tin cần xử lý. Chúng tôi có thể cần xác minh danh tính ở mức cần thiết để bảo vệ dữ liệu của bạn. Yêu cầu sẽ được tiếp nhận, xử lý theo thời hạn và các trường hợp ngoại lệ mà pháp luật quy định.",
      ],
    },
    {
      heading: "8. Cập nhật và liên hệ",
      paragraphs: [
        "Chính sách này được cập nhật khi hoạt động xử lý dữ liệu hoặc quy định pháp luật thay đổi. Phiên bản hiện hành được công bố tại trang này. Nếu cần sự đồng ý mới theo quy định, chúng tôi sẽ thông báo và xin đồng ý trước khi thực hiện mục đích xử lý mới.",
        "Người phụ trách: Nguyễn Thị Thái Hoàng. Hotline/Zalo: 0978 040 606. Email: nguyenthanhtam2607@gmail.com.",
      ],
    },
  ],
};

export const cookiePolicyPage: LegalPage = {
  slug: "chinh-sach-cookie",
  href: "/chinh-sach-cookie",
  title: "Chính sách cookie",
  description:
    "Cookie và công nghệ tương tự trên lapdatwifiviettelgiare.com: mục đích sử dụng và cách bạn quản lý lựa chọn của mình.",
  sections: [
    {
      paragraphs: [
        "Website lapdatwifiviettelgiare.com sử dụng cookie và các công nghệ tương tự để duy trì hoạt động, hỗ trợ trải nghiệm người dùng và đo lường hiệu quả website, quảng cáo. Chính sách này giải thích các mục đích sử dụng và cách bạn quản lý lựa chọn của mình.",
      ],
    },
    {
      heading: "1. Cookie là gì?",
      paragraphs: [
        "Cookie là tệp dữ liệu nhỏ được lưu trên trình duyệt hoặc thiết bị khi bạn truy cập website. Cookie có thể tồn tại trong phiên truy cập hoặc được lưu trong một khoảng thời gian nhất định. Các công nghệ tương tự, như thẻ theo dõi và bộ nhớ trình duyệt, có thể phục vụ mục đích tương tự.",
      ],
    },
    {
      heading: "2. Các nhóm cookie được sử dụng",
      paragraphs: [
        "Cookie thiết yếu: hỗ trợ các chức năng cần thiết, bảo mật truy cập và ghi nhớ lựa chọn quyền riêng tư. Nếu tắt các cookie này, một số chức năng của website có thể không hoạt động đúng.",
        "Cookie phân tích: hỗ trợ thống kê lượt truy cập, trang được xem, nguồn truy cập và tương tác để chúng tôi hiểu cách sử dụng website và cải thiện nội dung. Công cụ đo lường được sử dụng là Google Analytics (GA4). Ví dụ, các cookie thuộc nhóm _ga có thể xuất hiện tùy cấu hình.",
        "Cookie đo lường quảng cáo: giúp ghi nhận hiệu quả các chiến dịch quảng cáo và hành động như gửi yêu cầu tư vấn hoặc nhấp nút liên hệ. Website sử dụng công cụ đo lường chuyển đổi Google Ads; các cookie thuộc nhóm _gcl có thể xuất hiện tùy cấu hình.",
        "Google Tag Manager hỗ trợ quản lý việc kích hoạt các thẻ đo lường; bản thân các thẻ được triển khai quyết định những cookie và dữ liệu phát sinh. Cookie không thiết yếu chỉ được sử dụng theo lựa chọn đồng ý phù hợp của bạn và quy định áp dụng.",
      ],
    },
    {
      heading: "3. Cookie bên thứ ba",
      paragraphs: [
        "Một số cookie và dữ liệu kỹ thuật được xử lý bởi Google khi sử dụng các công cụ phân tích và quảng cáo. Bạn có thể xem cách Google sử dụng cookie, chính sách quyền riêng tư và quản lý tùy chọn quảng cáo tại Trung tâm quảng cáo của tôi.",
      ],
    },
    {
      heading: "4. Quản lý và từ chối cookie",
      paragraphs: [
        "Bạn có thể chấp nhận hoặc từ chối các nhóm cookie không thiết yếu, thay đổi lựa chọn tại mục cài đặt cookie trên website và rút lại sự đồng ý bất cứ lúc nào. Việc từ chối cookie phân tích hoặc quảng cáo không ngăn bạn xem thông tin hoặc gửi yêu cầu tư vấn.",
        "Bạn cũng có thể kiểm soát, chặn hoặc xóa cookie trong phần cài đặt của trình duyệt. Lưu ý rằng việc xóa cookie có thể làm mất các tùy chọn đã lưu, còn việc chặn cookie thiết yếu có thể ảnh hưởng đến một số chức năng. Nếu muốn hạn chế Google Analytics trên trình duyệt, bạn có thể tham khảo tiện ích chặn Google Analytics.",
      ],
    },
    {
      heading: "5. Thời hạn và cập nhật",
      paragraphs: [
        "Cookie phiên được xóa hoặc hết hiệu lực khi phiên truy cập kết thúc. Cookie lưu lâu hơn có thời hạn theo cấu hình từng công cụ hoặc bị xóa khi bạn thay đổi cài đặt trình duyệt. Chúng tôi cập nhật danh mục cookie khi thay đổi công cụ hoặc mục đích sử dụng và xin lại sự đồng ý khi cần thiết.",
        "Để tìm hiểu thêm về thông tin cá nhân và quyền của bạn, xem Chính sách bảo mật thông tin trên website. Mọi yêu cầu liên quan đến cookie có thể gửi đến số 0978 040 606 hoặc email nguyenthanhtam2607@gmail.com.",
      ],
    },
  ],
};

export const termsOfUsePage: LegalPage = {
  slug: "dieu-khoan-su-dung",
  href: "/dieu-khoan-su-dung",
  title: "Điều khoản sử dụng website",
  description:
    "Điều khoản áp dụng khi bạn truy cập hoặc sử dụng website lapdatwifiviettelgiare.com — kênh tư vấn và hỗ trợ đăng ký dịch vụ Viettel.",
  sections: [
    {
      paragraphs: [
        "Các điều khoản dưới đây áp dụng khi bạn truy cập hoặc sử dụng website lapdatwifiviettelgiare.com. Website do Nguyễn Thị Thái Hoàng phụ trách với vai trò đối tác kinh doanh theo hợp đồng hợp tác với Viettelpost, hỗ trợ tư vấn và đăng ký dịch vụ Viettel; đây không phải cổng thông tin chính thức của Tập đoàn Viettel.",
      ],
    },
    {
      heading: "1. Phạm vi hoạt động của website",
      paragraphs: [
        "Website cung cấp thông tin tham khảo về dịch vụ Internet, truyền hình, camera; tiếp nhận yêu cầu tư vấn; hỗ trợ kiểm tra hạ tầng, báo giá và kết nối với đơn vị cung cấp dịch vụ. Việc gửi form hoặc bấm nút liên hệ không đồng nghĩa với việc bạn đã ký hợp đồng viễn thông hoặc cam kết mua dịch vụ.",
        "Hợp đồng dịch vụ do khách hàng và đơn vị Viettel có thẩm quyền giao kết, quy định các quyền và nghĩa vụ về cung cấp dịch vụ, cước phí, thiết bị, lắp đặt, bảo hành, bảo trì và chấm dứt hợp đồng.",
      ],
    },
    {
      heading: "2. Thông tin gói cước, giá và ưu đãi",
      paragraphs: [
        "Chúng tôi cố gắng cập nhật thông tin theo chính sách cung cấp dịch vụ hiện hành. Giá cước, ưu đãi, thiết bị đi kèm, phạm vi áp dụng và năng lực hạ tầng có thể khác nhau theo khu vực, thời điểm, gói đăng ký và điều kiện của khách hàng.",
        "Trước khi đăng ký chính thức, bạn được thông tin về các khoản chi phí và điều kiện áp dụng để cân nhắc. Các nội dung được xác nhận trong báo giá và hợp đồng dịch vụ là căn cứ thực hiện; nếu có khác biệt đáng kể so với nội dung đã quảng cáo, bạn có thể yêu cầu giải thích và không bắt buộc tiếp tục đăng ký.",
      ],
    },
    {
      heading: "3. Quyền và trách nhiệm của người sử dụng",
      bullets: [
        "Cung cấp thông tin chính xác và chỉ gửi thông tin của mình hoặc của người đã đồng ý cho bạn cung cấp.",
        "Sử dụng website đúng mục đích; không giả mạo, gửi spam, phát tán mã độc, tìm cách truy cập trái phép hoặc cản trở hoạt động của hệ thống.",
        "Đọc thông tin gói cước và điều kiện dịch vụ, xác nhận báo giá trước khi giao kết hợp đồng.",
        "Có quyền yêu cầu giải thích, sửa thông tin, rút lại yêu cầu tư vấn, khiếu nại hoặc thực hiện quyền bảo vệ người tiêu dùng theo quy định.",
      ],
    },
    {
      heading: "4. Trách nhiệm của bên vận hành",
      paragraphs: [
        "Chúng tôi có trách nhiệm cung cấp thông tin tư vấn trung thực, tiếp nhận và chuyển yêu cầu tới bên có thẩm quyền, bảo vệ thông tin cá nhân và hỗ trợ xử lý phản ánh trong phạm vi vai trò của mình. Các vấn đề thuộc hợp đồng viễn thông được giải quyết cùng đơn vị cung cấp dịch vụ theo hợp đồng và quy định có liên quan.",
        "Website có thể gặp gián đoạn kỹ thuật hoặc có liên kết đến website của bên thứ ba. Chúng tôi sẽ cố gắng khắc phục lỗi và hướng dẫn người dùng tới kênh phù hợp. Điều khoản này không loại trừ hoặc hạn chế các quyền của người tiêu dùng hay trách nhiệm mà pháp luật không cho phép loại trừ.",
      ],
    },
    {
      heading: "5. Quyền sở hữu trí tuệ",
      paragraphs: [
        "Tên thương hiệu, logo và các dấu hiệu nhận diện Viettel thuộc quyền của chủ sở hữu tương ứng. Việc thể hiện trên website nhằm giới thiệu, tư vấn và hỗ trợ đăng ký dịch vụ trong phạm vi được phép; không có nghĩa rằng website là cổng thông tin chính thức của Viettel.",
        "Không sao chép hoặc sử dụng trái phép nội dung, thiết kế hoặc tài sản của website và của bên thứ ba. Người dùng có thể tham khảo, chia sẻ thông tin bằng cách dẫn nguồn phù hợp và tuân thủ quy định pháp luật.",
      ],
    },
    {
      heading: "6. Giải quyết phản ánh và thay đổi điều khoản",
      paragraphs: [
        "Nếu có thắc mắc về thông tin trên website, báo giá, yêu cầu tư vấn hoặc nghi ngờ giả mạo, bạn có thể liên hệ Nguyễn Thị Thái Hoàng qua 0978 040 606 hoặc nguyenthanhtam2607@gmail.com. Khi vấn đề thuộc đơn vị cung cấp dịch vụ, chúng tôi hỗ trợ hướng dẫn bạn liên hệ đúng bên có trách nhiệm.",
        "Điều khoản có thể được cập nhật để phù hợp với hoạt động của website và pháp luật. Bản hiện hành được đăng tại trang này; việc thay đổi điều khoản website không tự động làm thay đổi hợp đồng dịch vụ bạn đã ký.",
      ],
    },
  ],
};

export const paymentPolicyPage: LegalPage = {
  slug: "chinh-sach-thanh-toan",
  href: "/chinh-sach-thanh-toan",
  title: "Chính sách thanh toán và các khoản phí",
  description:
    "Cách xác nhận chi phí và thanh toán khi đăng ký dịch vụ Internet, truyền hình hoặc camera Viettel qua kênh tư vấn lapdatwifiviettelgiare.com.",
  sections: [
    {
      paragraphs: [
        "Chính sách này giải thích cách xác nhận chi phí và thanh toán khi khách hàng đăng ký dịch vụ Internet, truyền hình hoặc camera Viettel qua lapdatwifiviettelgiare.com. Website là kênh tư vấn và hỗ trợ đăng ký, không phải cổng thanh toán chính thức của Viettel.",
      ],
    },
    {
      heading: "1. Tư vấn và kiểm tra hạ tầng",
      paragraphs: [
        "Việc gửi yêu cầu tư vấn, hỏi giá hoặc đề nghị kiểm tra khả năng cung cấp dịch vụ trên website không phải thanh toán hay đặt cọc. Khách hàng chỉ phát sinh nghĩa vụ thanh toán khi đã đồng ý với báo giá, điều kiện dịch vụ và thực hiện thủ tục đăng ký theo hướng dẫn hợp lệ.",
      ],
    },
    {
      heading: "2. Các khoản phí có thể phát sinh",
      bullets: [
        "Cước dịch vụ định kỳ: khoản tiền sử dụng Internet, truyền hình hoặc dịch vụ khác theo gói cước, kỳ thanh toán được lựa chọn.",
        "Phí hòa mạng/lắp đặt: tùy chính sách gói cước, khu vực và chương trình ưu đãi tại thời điểm đăng ký.",
        "Chi phí thiết bị, vật tư hoặc dịch vụ bổ sung: nếu khách hàng có nhu cầu hoặc điều kiện thi công yêu cầu, phải được làm rõ trước khi khách hàng đồng ý.",
        "Thuế, phí hoặc khoản thanh toán khác: nếu áp dụng, được xác định theo báo giá, hợp đồng và quy định hiện hành.",
      ],
      paragraphsAfter: [
        "Mức giá trên website được trình bày bằng đồng Việt Nam (VND). Trước khi ký hợp đồng, khách hàng cần được xác nhận tổng các khoản phải thanh toán, bao gồm giá đã hay chưa bao gồm thuế, kỳ trả cước, khoản phát sinh một lần, điều kiện miễn giảm và các cam kết đi kèm. Không mặc định mọi chương trình đều được áp dụng cho tất cả địa chỉ.",
      ],
    },
    {
      heading: "3. Ưu đãi và thiết bị đi kèm",
      paragraphs: [
        "Ưu đãi như miễn hoặc giảm phí hòa mạng, tặng camera, trang bị modem hoặc tặng thời gian sử dụng chỉ áp dụng khi khách hàng đáp ứng các điều kiện của chương trình tại thời điểm đăng ký. Hình thức sở hữu, mượn hoặc hoàn trả thiết bị được xác định trong hợp đồng và chính sách của đơn vị cung cấp.",
      ],
    },
    {
      heading: "4. Hình thức và thời điểm thanh toán",
      paragraphs: [
        "Website không yêu cầu khách hàng nhập thông tin thẻ, tài khoản ngân hàng, mã OTP hoặc chuyển tiền để gửi biểu mẫu tư vấn. Sau khi xác nhận đơn đăng ký, khách hàng thực hiện thanh toán theo hướng dẫn của đơn vị Viettel có thẩm quyền và theo các khoản ghi nhận trong hợp đồng hoặc chứng từ hợp lệ.",
        "Khách hàng cần kiểm tra đúng tên đơn vị hoặc người được phép thu tiền, nội dung thanh toán và số tiền trước khi giao dịch. Không chuyển tiền vào tài khoản không được xác nhận, không cung cấp OTP hoặc mật khẩu ngân hàng cho người tư vấn. Nếu nhận được yêu cầu thanh toán bất thường, hãy tạm dừng giao dịch và xác minh qua kênh chính thức của nhà cung cấp.",
      ],
    },
    {
      heading: "5. Hóa đơn, hoàn tiền và thay đổi đăng ký",
      paragraphs: [
        "Hóa đơn, biên nhận, chính sách hoàn tiền, hủy đăng ký, chuyển địa điểm, thay đổi gói cước hoặc chấm dứt dịch vụ được thực hiện theo hợp đồng, chính sách của đơn vị trực tiếp cung cấp/thu tiền và pháp luật áp dụng.",
        "Nếu bạn chưa ký hợp đồng và chưa phát sinh giao dịch thanh toán, bạn có thể yêu cầu dừng việc tư vấn. Khi đã thanh toán, nếu có vướng mắc về khoản phí, yêu cầu hủy hoặc hoàn tiền, vui lòng chuẩn bị thông tin đăng ký và chứng từ giao dịch để bên có trách nhiệm kiểm tra. Chúng tôi hỗ trợ kết nối với đơn vị thu tiền, không tự cam kết hoàn tiền thay nhà cung cấp.",
      ],
    },
    {
      heading: "6. Hỗ trợ về chi phí và thanh toán",
      paragraphs: [
        "Mọi thắc mắc về báo giá, chương trình ưu đãi, phí lắp đặt và hướng dẫn thanh toán, vui lòng liên hệ người phụ trách Nguyễn Thị Thái Hoàng qua hotline/Zalo 0978 040 606 hoặc email nguyenthanhtam2607@gmail.com.",
        "Chính sách này được cập nhật khi thông tin về quy trình thanh toán hoặc chính sách dịch vụ thay đổi. Khách hàng luôn cần xác nhận báo giá và hợp đồng cụ thể trước khi thanh toán.",
      ],
    },
  ],
};

export const legalPages = [
  aboutPage,
  privacyPolicyPage,
  cookiePolicyPage,
  termsOfUsePage,
  paymentPolicyPage,
] as const;

export function getLegalPage(slug: string) {
  return legalPages.find((page) => page.slug === slug) ?? null;
}
