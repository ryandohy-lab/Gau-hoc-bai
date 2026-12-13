/* ===== ĐỀ CƯƠNG CUỐI KÌ I – LỊCH SỬ & ĐỊA LÍ 6 (THCS Nguyễn Du, năm học 2026 – 2027) =====
   CK(...) = câu trong đề cương của trường; CM/CT/CS = câu soạn thêm bám đề cương (lv 1 = nâng cao, không đánh dấu).
   Đáp án theo sách giáo khoa Kết nối tri thức. */
function CK(q, o, a, keep) { _push({ t: "mc", q, o, a, src: "dc", ck: 1, keep: keep ? 1 : 0 }); }
function CKT(q, st) { _push({ t: "tf", q, st: st.map((x) => [x.slice(1), x[0] === "+"]), src: "dc", ck: 1 }); }
function CKS(q, a, h) { _push({ t: "sa", q, a: a.split("|"), h: h || "Ghi ngắn gọn", src: "dc", ck: 1 }); }
function CM(q, o, lv) { _push({ t: "mc", q, o, a: 0, lv, ck: 1 }); }
function CT(q, st, lv) { _push({ t: "tf", q, st: st.map((x) => [x.slice(1), x[0] === "+"]), lv, ck: 1 }); }
function CS(q, a, h, lv) { if (typeof h === "number") { lv = h; h = ""; } const ans = a.split("|"); _push({ t: "sa", q, a: ans, h: h || (ans.every((x) => /^[\d.,]+$/.test(x)) ? "Chỉ ghi số" : "Ghi ngắn gọn"), lv, ck: 1 }); }

/* ---------- PHÂN MÔN LỊCH SỬ ---------- */
VL("s8");
CK("Theo chế độ Vác-na, xã hội Ấn Độ cổ đại có bao nhiêu đẳng cấp?",["1 đẳng cấp.","2 đẳng cấp.","3 đẳng cấp.","4 đẳng cấp."],3,1);
CK("Theo chế độ Vác-na, đẳng cấp nào đứng đầu trong xã hội Ấn Độ cổ đại?",["Bra-man.","Ksa-tri-a.","Vai-si-a.","Su-đra."],0,1);
CK("Theo chế độ Vác-na, đẳng cấp Ksa-tri-a trong xã hội Ấn Độ cổ đại gồm những thành phần nào?",["Những người làm nghề thủ công và buôn bán.","Những người làm nghề nông và chăn nuôi.","Tăng lữ, những người lo việc cúng tế.","Vương công, quý tộc."],3,1);
CK("Theo chế độ Vác-na, đẳng cấp nào thấp nhất trong bốn đẳng cấp của xã hội Ấn Độ cổ đại?",["Bra-man.","Ksa-tri-a.","Vai-si-a.","Su-đra."],3,1);
CK("Hai tôn giáo nào dưới đây được ra đời ở Ấn Độ?",["Phật giáo và Hin-đu giáo.","Thiên Chúa giáo và Hồi giáo.","Nho giáo và Đạo giáo.","Hồi giáo và Ki-tô giáo."],0);
CK("Chữ viết nào dưới đây được sử dụng phổ biến ở Ấn Độ cổ đại?",["Chữ La-tinh.","Chữ Phạn.","Chữ tượng hình.","Chữ Hán."],1);
CK("Hai bộ sử thi nổi tiếng của Ấn Độ cổ đại là",["I-li-át và Ô-đi-xê.","Ra-ma-ya-na và Ma-ha-bha-ra-ta.","Thần khúc và Đôn Ki-hô-tê.","Tam quốc diễn nghĩa và Tây du ký."],1);
CK("Trên lĩnh vực toán học, người Ấn Độ cổ đại đã đạt được thành tựu nào?",["Phát minh ra hệ thống chữ cái La-tinh.","Sáng tạo ra số 0 và hệ thống chữ số tự nhiên.","Phát minh ra máy hơi nước.","Tìm ra định luật vạn vật hấp dẫn."],1);
CK("Tác phẩm Ra-ma-ya-na và Ma-ha-bha-ra-ta thuộc thể loại văn học nào?",["Sử thi.","Truyện ngắn.","Truyền thuyết.","Văn xuôi."],0);
CK("Công trình kiến trúc tiêu biểu nào dưới đây của Ấn Độ cổ đại gắn liền với Phật giáo?",["Đấu trường Cô-li-dê.","Đền Pác-tê-nông.","Đại bảo tháp San-chi.","Vạn Lý Trường Thành."],2);
CM("Hai con sông lớn gắn liền với sự hình thành nền văn minh Ấn Độ cổ đại là",["Sông Ấn và sông Hằng","Hoàng Hà và Trường Giang","Sông Nin và sông Ơ-phrát","Sông Ti-gơ-rơ và sông Ơ-phrát"]);
CM("Đẳng cấp Vai-si-a trong xã hội Ấn Độ cổ đại gồm những người nào?",["Nông dân, thợ thủ công, thương nhân","Tăng lữ lo việc cúng tế","Vương công, quý tộc","Người lệ thuộc, nô lệ"]);
CM("Người sáng lập ra đạo Phật ở Ấn Độ cổ đại là",["Thích Ca Mâu Ni (Tất-đạt-đa Gô-ta-ma)","Khổng Tử","Ac-si-mét","A-sô-ca"]);
CM("Theo chế độ Vác-na, những người thuộc đẳng cấp sau phải phục tùng đẳng cấp trước. Điều này cho thấy xã hội Ấn Độ cổ đại",["có sự phân biệt đẳng cấp rất sâu sắc","hoàn toàn bình đẳng giữa mọi người","không có người giàu và người nghèo","do nông dân nắm quyền cai trị"],1);
CM("Hệ thống chữ số và số 0 của người Ấn Độ cổ đại có ý nghĩa như thế nào đối với ngày nay?",["Là cơ sở của hệ chữ số mà thế giới đang sử dụng phổ biến","Chỉ được dùng trong các ngôi chùa","Đã bị lãng quên hoàn toàn","Chỉ dùng để ghi chép kinh Phật"],1);
CT("Về chế độ Vác-na ở Ấn Độ cổ đại:",["+a) Bra-man là đẳng cấp cao nhất, gồm những người lo việc tôn giáo.","+b) Su-đra là đẳng cấp thấp nhất, chịu nhiều thiệt thòi.","-c) Mọi người được tự do chuyển từ đẳng cấp này sang đẳng cấp khác.","+d) Chế độ Vác-na phản ánh sự phân biệt sâu sắc trong xã hội."]);
CT("Về thành tựu văn hóa Ấn Độ cổ đại:",["+a) Chữ Phạn là chữ viết phổ biến ở Ấn Độ cổ đại.","-b) Ấn Độ là quê hương của Nho giáo và Đạo giáo.","+c) Người Ấn Độ cổ đại sáng tạo ra số 0.","+d) Đại bảo tháp San-chi là công trình kiến trúc gắn với Phật giáo."]);
CS("Đẳng cấp cao nhất trong chế độ Vác-na của Ấn Độ cổ đại là đẳng cấp nào?","Bra-man|braman|bra man");

VL("s9");
CK("Công trình kiến trúc phòng thủ nào dưới đây được xây dựng bởi nhiều triều đại phong kiến Trung Quốc?",["Vạn Lý Trường Thành.","Đấu trường Cô-li-dê.","Đại bảo tháp San-chi.","Đền Pác-tê-nông."],0);
CK("Dưới thời nhà Thương, Trung Quốc đã đạt được những thành tựu nào dưới đây?",["Chế tạo máy hơi nước và xây dựng đường sắt.","Phát minh ra điện thoại và sử dụng nó.","Chế tạo ô tô và đóng tàu chạy bằng máy.","Biết luyện kim, làm đồ đồng và có chữ viết."],3,1);
CK("Tác phẩm sử học nổi tiếng của Trung Quốc thời cổ đại là",["I-li-át.","Sử kí.","Ra-ma-ya-na.","Ô-đi-xê."],1);
CK("Trong lĩnh vực y học, người Trung Quốc cổ đại đã đạt được thành tựu nổi bật nào dưới đây?",["Biết sử dụng thuốc và chữa bệnh bằng phương pháp châm cứu.","Phát minh ra máy chụp X-quang.","Chế tạo ra kính hiển vi điện tử.","Phát minh ra thuốc kháng sinh."],0);
CK("Một trong những chữ viết cổ của người Trung Quốc là",["Chữ Bra-mi.","Chữ giáp cốt.","Chữ Phạn.","Chữ La-tinh."],1);
CM("Hai con sông lớn gắn liền với nền văn minh Trung Quốc cổ đại là",["Hoàng Hà và Trường Giang","Sông Ấn và sông Hằng","Sông Nin và sông Ti-gơ-rơ","Sông Mê Công và sông Hồng"]);
CM("Người thống nhất Trung Quốc vào năm 221 TCN là",["Tần Thủy Hoàng","Lưu Bang","Khổng Tử","Tư Mã Thiên"]);
CM("Chữ giáp cốt của người Trung Quốc cổ đại được khắc trên",["Mai rùa, xương thú","Giấy pa-pi-rút","Đất sét ướt","Lá cây bối"]);
CM("Tác giả của bộ Sử kí là",["Tư Mã Thiên","Khổng Tử","Tần Thủy Hoàng","Lão Tử"]);
CM("Phù sa của sông Hoàng Hà và Trường Giang bồi đắp nên đồng bằng rộng lớn. Điều này giúp cư dân Trung Quốc cổ đại sớm phát triển",["nông nghiệp trồng trọt","nghề đánh cá biển xa","buôn bán đường biển là chủ yếu","chăn nuôi tuần lộc"]);
CM("Vì sao Hoàng Hà vừa được coi là “niềm kiêu hãnh” vừa là “nỗi buồn” của nhân dân Trung Quốc?",["Phù sa bồi đắp đồng bằng màu mỡ nhưng lũ lụt thường xuyên gây thiệt hại","Sông chảy qua sa mạc nên không có nước","Sông quá nhỏ, không đi lại được","Sông chỉ chảy qua vùng núi cao"],1);
CM("Điểm giống nhau về điều kiện tự nhiên giữa Ấn Độ và Trung Quốc cổ đại là",["Đều có những dòng sông lớn bồi đắp nên đồng bằng phù sa màu mỡ","Đều có nhiều núi đá, đất đai khô cằn","Đều nằm trên bán đảo có nhiều hải cảng tốt","Đều là sa mạc rộng lớn"],1);
CT("Về Trung Quốc thời cổ đại:",["+a) Lưu vực Hoàng Hà và Trường Giang có đồng bằng rộng lớn, màu mỡ.","+b) Chữ giáp cốt là một trong những chữ viết cổ của người Trung Quốc.","-c) Vạn Lý Trường Thành là công trình gắn liền với Phật giáo.","+d) Người Trung Quốc cổ đại biết chữa bệnh bằng châm cứu."]);
CT("Đọc thông tin: “Hoàng Hà mang nhiều phù sa, bồi đắp nên đồng bằng Hoa Bắc rộng lớn, nhưng cũng thường xuyên gây lũ lụt.”",["+a) Phù sa của Hoàng Hà tạo điều kiện cho nông nghiệp phát triển.","+b) Lũ lụt của Hoàng Hà gây nhiều thiệt hại cho cư dân.","-c) Hoàng Hà chỉ mang lại khó khăn, không đem lại lợi ích nào.","+d) Muốn sản xuất ổn định, cư dân phải đắp đê, làm thủy lợi."],1);
CS("Ai là người thống nhất Trung Quốc vào năm 221 TCN?","Tần Thủy Hoàng|tan thuy hoang|Doanh Chính");

VL("s10");
CK("Những đặc điểm tự nhiên nào dưới đây có tác động đến sự hình thành và phát triển của nền văn minh Hy Lạp và La Mã?",["Có nhiều đồng bằng rộng lớn, đất đai màu mỡ.","Có nhiều núi, biển và các hải cảng thuận lợi.","Có nhiều sa mạc rộng lớn và khí hậu khô hạn.","Có nhiều sông lớn với nguồn nước dồi dào."],1);
CK("Điều kiện tự nhiên của Hy Lạp cổ đại không thuận lợi cho hoạt động kinh tế nào sau đây?",["Buôn bán đường biển.","Đánh bắt cá.","Giao lưu hàng hải.","Trồng lúa nước trên những đồng bằng rộng lớn."],3,1);
CK("Biển và các hải cảng có vai trò như thế nào đối với Hy Lạp và La Mã cổ đại?",["Tạo điều kiện phát triển giao thông đường bộ.","Giúp phát triển nông nghiệp trồng lúa nước.","Tạo điều kiện phát triển thương mại.","Giúp hạn chế hoạt động trao đổi hàng hóa."],2);
CK("Hoạt động kinh tế nào có điều kiện phát triển thuận lợi nhờ vị trí tiếp giáp với biển của Hy Lạp và La Mã cổ đại?",["Buôn bán đường biển.","Trồng lúa nước.","Khai thác rừng nhiệt đới.","Chăn nuôi tuần lộc."],0);
CK("Nhờ có nhiều hải cảng và điều kiện thuận lợi về biển đảo, cư dân Hy Lạp và La Mã cổ đại đã",["hạn chế giao lưu với các nền văn minh khác.","phát triển mạnh hoạt động hàng hải và thương mại.","chỉ tập trung phát triển nông nghiệp.","không cần trao đổi hàng hóa với bên ngoài."],1);
CKT("Đọc đoạn văn: “Vùng đất của Hy Lạp cổ đại lớn hơn nước Hy Lạp ngày nay rất nhiều với trung tâm nằm ở phía nam bán đảo Ban-căng. Địa hình bị chia cắt thành nhiều vùng đồng bằng nhỏ hẹp bởi các dãy núi thấp chạy dài ra biển. Đất đai canh tác ít và không màu mỡ, chỉ thích hợp trồng các cây lâu năm như nho, ô liu… Bù lại, Hy Lạp có nhiều vũng, vịnh, thuận lợi cho việc thành lập những hải cảng. Ở đây còn có nhiều khoáng sản như đồng, vàng, bạc…”",["+a) Địa hình bị chia cắt thành nhiều đồng bằng nhỏ hẹp khiến việc giao lưu giữa các vùng ở Hy Lạp cổ đại gặp nhiều khó khăn.","-b) Đất đai ít màu mỡ đã tạo điều kiện thuận lợi để cư dân Hy Lạp cổ đại phát triển mạnh nghề trồng lúa nước.","+c) Có nhiều vũng, vịnh và hải cảng thuận lợi đã góp phần thúc đẩy cư dân Hy Lạp cổ đại phát triển hoạt động giao thương bằng đường biển.","+d) Đất đai ở Hy Lạp cổ đại thích hợp trồng các cây lâu năm như nho, ô liu."]);
CKT("Đọc đoạn văn: “Từ thế kỉ VIII đến thế kỉ IV TCN, ở Hy Lạp hình thành hàng chục nhà nước nhỏ, được gọi là nhà nước thành bang (hay thị quốc). Mỗi thành bang có một thành thị làm trung tâm, xung quanh là vùng đất trồng trọt… A-ten là thành bang quan trọng nhất, tiêu biểu cho chế độ dân chủ ở Hy Lạp cổ đại. Để bảo vệ nền dân chủ và ngăn chặn những âm mưu đảo chính, “chế độ bỏ phiếu bằng vỏ sò” đã được thực hiện. Đến thế kỉ I TCN, Hy Lạp bị Đế quốc La Mã thôn tính.”",["+a) Sự hình thành nhiều nhà nước thành bang cho thấy Hy Lạp cổ đại không tồn tại một nhà nước thống nhất mà gồm nhiều nhà nước nhỏ.","+b) Việc thực hiện chế độ bỏ phiếu bằng vỏ sò ở A-ten nhằm bảo vệ nền dân chủ và ngăn chặn những âm mưu đảo chính.","-c) Mỗi thành bang Hy Lạp đều có chung một chính quyền trung ương đứng đầu, quản lí toàn bộ lãnh thổ Hy Lạp.","+d) A-ten là thành bang tiêu biểu cho chế độ dân chủ ở Hy Lạp cổ đại."]);
CM("Trung tâm của Hy Lạp cổ đại nằm ở",["phía nam bán đảo Ban-căng","bán đảo I-ta-li-a","lưu vực sông Nin","lưu vực sông Hằng"]);
CM("Thành bang tiêu biểu cho chế độ dân chủ ở Hy Lạp cổ đại là",["A-ten","Xpác-ta","Rô-ma","Ba-bi-lon"]);
CM("Đất đai Hy Lạp cổ đại ít màu mỡ, chỉ thích hợp trồng các loại cây lâu năm như",["nho, ô liu","lúa nước, ngô","lúa mì, lúa mạch trên đồng bằng lớn","cà phê, cao su"]);
CM("Bộ chữ cái mà người La Mã cổ đại hoàn thiện, ngày nay được dùng phổ biến trên thế giới là",["Chữ cái La-tinh","Chữ Phạn","Chữ giáp cốt","Chữ hình nêm"]);
CM("Công trình kiến trúc nổi tiếng của La Mã cổ đại là",["Đấu trường Cô-li-dê","Đại bảo tháp San-chi","Kim tự tháp Kê-ốp","Vạn Lý Trường Thành"]);
CM("Hai bộ sử thi I-li-át và Ô-đi-xê là thành tựu văn học của",["Hy Lạp cổ đại","Ấn Độ cổ đại","Trung Quốc cổ đại","Ai Cập cổ đại"]);
CM("Vì sao cư dân Hy Lạp cổ đại phải đẩy mạnh buôn bán đường biển?",["Đất canh tác ít, không đủ lương thực nhưng lại có nhiều hải cảng thuận lợi","Vì đất đai rộng, màu mỡ nên thừa lúa gạo","Vì không có biển nên phải đi đường bộ","Vì sông lớn bồi đắp phù sa quanh năm"],1);
CM("Điểm khác biệt cơ bản về điều kiện tự nhiên giữa Hy Lạp, La Mã với Ấn Độ, Trung Quốc cổ đại là",["Hy Lạp, La Mã nhiều núi, đất ít màu mỡ nhưng giáp biển; Ấn Độ, Trung Quốc có sông lớn và đồng bằng màu mỡ","Hy Lạp, La Mã có đồng bằng phù sa rộng lớn hơn","Ấn Độ, Trung Quốc có nhiều hải cảng hơn nên buôn bán biển là chính","Hai khu vực có điều kiện tự nhiên hoàn toàn giống nhau"],1);
CT("Về Hy Lạp và La Mã cổ đại:",["+a) Hy Lạp và La Mã có nhiều vũng, vịnh thuận lợi lập hải cảng.","-b) Nông nghiệp trồng lúa nước là ngành kinh tế chủ yếu của Hy Lạp cổ đại.","+c) Hy Lạp bị Đế quốc La Mã thôn tính vào thế kỉ I TCN.","+d) Đấu trường Cô-li-dê là công trình kiến trúc của La Mã cổ đại."]);
CS("Thành bang nào tiêu biểu cho chế độ dân chủ ở Hy Lạp cổ đại?","A-ten|aten|a ten|Athens");

/* ---------- PHÂN MÔN ĐỊA LÍ ---------- */
VL("d10");
CK("Lớp vỏ Trái Đất tồn tại ở trạng thái nào?",["Rắn chắc.","Lỏng hoàn toàn.","Khí nóng.","Nóng chảy hoàn toàn."],0);
CK("Lớp man-ti tồn tại ở trạng thái nào sau đây?",["Rắn chắc.","Lỏng đến rắn.","Quánh dẻo đến rắn.","Rắn đến lỏng."],2,1);
CK("Trái Đất được cấu tạo bởi các lớp nào sau đây?",["Man-ti, vỏ Trái Đất và nhân trong.","Nhân (lõi), nhân ngoài, vỏ Trái Đất.","Vỏ Trái Đất, man-ti và nhân (lõi).","Vỏ lục địa, nhân (lõi) và man-ti."],2,1);
CK("Trái Đất được cấu tạo bởi bao nhiêu lớp chính từ ngoài vào trong?",["2 lớp.","3 lớp.","4 lớp.","5 lớp."],1,1);
CK("Nhiệt độ của nhân Trái Đất khoảng bao nhiêu?",["2000°C.","3000°C.","4000°C.","5000°C."],3,1);
CK("Vỏ Trái Đất có độ dày khoảng bao nhiêu km?",["Dưới 70 km.","2900 km.","3900 km.","3400 km."],0,1);
CK("Nhân Trái Đất có độ dày khoảng bao nhiêu km?",["Dưới 70 km.","2900 km.","3400 km.","3900 km."],2,1);
CK("Lớp man-ti có độ dày khoảng bao nhiêu km?",["Dưới 70 km.","2900 km.","3400 km.","3900 km."],1,1);
CM("Lớp nào của Trái Đất mỏng nhất nhưng là nơi tồn tại của sự sống và các hoạt động của con người?",["Vỏ Trái Đất","Man-ti","Nhân ngoài","Nhân trong"]);
CM("Theo thứ tự từ ngoài vào trong, các lớp cấu tạo của Trái Đất là",["Vỏ Trái Đất – man-ti – nhân","Nhân – man-ti – vỏ Trái Đất","Man-ti – vỏ Trái Đất – nhân","Vỏ Trái Đất – nhân – man-ti"]);
CM("Vỏ Trái Đất được cấu tạo bởi một số địa mảng lớn nằm kề nhau. Các mảng này",["di chuyển rất chậm, có thể tách xa nhau hoặc xô vào nhau","đứng yên tuyệt đối","di chuyển rất nhanh, mỗi ngày vài ki-lô-mét","chỉ có ở dưới đáy đại dương"]);
CM("Càng vào sâu bên trong Trái Đất thì",["nhiệt độ và áp suất càng tăng","nhiệt độ càng giảm","áp suất càng giảm","nhiệt độ không thay đổi"],1);
CT("Về cấu tạo của Trái Đất:",["+a) Vỏ Trái Đất là lớp mỏng nhất, ở trạng thái rắn chắc.","+b) Man-ti dày khoảng 2900 km, vật chất ở trạng thái quánh dẻo đến rắn.","-c) Nhân Trái Đất là lớp mỏng nhất và lạnh nhất.","+d) Nhiệt độ ở nhân Trái Đất có thể lên tới khoảng 5000°C."]);
CS("Trái Đất được cấu tạo bởi mấy lớp chính?","3|ba");
CS("Lớp man-ti dày khoảng bao nhiêu ki-lô-mét?","2900|2 900");

VL("d11");
CK("Nội sinh có tác động như thế nào với địa hình trên bề mặt Trái Đất?",["Làm địa hình mặt đất gồ ghề.","Phá huỷ địa hình bề mặt đất.","Bồi tụ, lấp đầy các vùng trũng.","Tạo ra các dạng địa hình nhỏ."],0);
CK("Nội lực tạo ra hiện tượng nào sau đây?",["Động đất, núi lửa.","Sóng thần, xoáy nước.","Lũ lụt, sạt lở đất.","Phong hóa, xâm thực."],0);
CK("Ngoại sinh là các quá trình xảy ra ở đâu?",["Bên trong Trái Đất.","Bên ngoài, trên bề mặt Trái Đất.","Trong lớp nhân Trái Đất.","Trong lớp man-ti."],1);
CK("Ngoại sinh có tác động như thế nào?",["Nâng cao và làm biến dạng địa hình.","Phá vỡ, san bằng địa hình do nội sinh tạo nên.","Chỉ làm thay đổi nhiệt độ bề mặt Trái Đất.","Chỉ tạo ra các dãy núi cao, đồ sộ trên thế giới."],1);
CKT("Đọc đoạn văn: “Trong quá trình di chuyển, các địa mảng có thể xô vào nhau hoặc tách xa nhau khiến cho các lớp đất đá ở đới tiếp giáp giữa các địa mảng bị dồn ép, uốn lên thành núi; hoặc bị đứt gãy, vật chất nóng chảy phun trào lên mặt đất tạo thành núi lửa. Đồng thời với quá trình nâng cao do nội sinh thì núi cũng chịu tác động phá huỷ của ngoại sinh.”",["+a) Khi các mảng xô vào nhau, các lớp đất đá ở đới tiếp giáp có thể bị dồn ép, uốn lên thành núi.","+b) Khi các địa mảng bị đứt gãy, vật chất nóng chảy có thể phun trào lên mặt đất tạo thành núi lửa.","-c) Núi chịu tác động của nội sinh, không chịu tác động của ngoại sinh.","+d) Núi được hình thành chủ yếu do quá trình nội sinh."]);
CM("Quá trình phong hóa, xâm thực và bồi tụ thuộc quá trình",["ngoại sinh","nội sinh","tạo núi","động đất"]);
CM("Nhân tố chủ yếu của quá trình ngoại sinh là",["nhiệt độ, gió, nước chảy, sóng biển, sinh vật và con người","sự di chuyển của các mảng kiến tạo","vật chất nóng chảy trong man-ti","các đợt động đất mạnh"]);
CM("Dãy núi Hi-ma-lay-a được hình thành chủ yếu do",["hai mảng kiến tạo xô vào nhau, nội sinh nâng cao đất đá","gió thổi mài mòn","sông ngòi bồi tụ phù sa","sóng biển xâm thực"],1);
CM("Nội sinh và ngoại sinh có mối quan hệ như thế nào?",["Diễn ra đồng thời, tác động ngược nhau, tạo nên sự đa dạng của địa hình","Không liên quan gì đến nhau","Ngoại sinh chỉ xảy ra khi nội sinh dừng lại","Cả hai đều chỉ làm địa hình cao thêm"],1);
CT("Về quá trình nội sinh và ngoại sinh:",["+a) Nội sinh xảy ra bên trong Trái Đất.","+b) Ngoại sinh có xu hướng san bằng, hạ thấp địa hình.","-c) Phong hóa đá là kết quả của quá trình nội sinh.","+d) Con người cũng là một nhân tố tác động đến quá trình ngoại sinh."]);
CS("Quá trình xảy ra ở bên ngoài, trên bề mặt Trái Đất được gọi là quá trình gì?","ngoại sinh|ngoai sinh");

VL("d12");
CK("Sự di chuyển của các địa mảng là nguyên nhân gây ra loại thiên tai nào sau đây?",["Bão, dông lốc.","Lũ lụt, hạn hán.","Núi lửa, động đất.","Lũ quét, sạt lở đất."],2);
CK("Nguyên nhân gây ra hiện tượng động đất là",["các mảng kiến tạo dịch chuyển.","các trận bão lớn gây ra.","sóng thần.","trục Trái Đất nghiêng."],0);
CK("Sản phẩm phun trào của núi lửa là gì?",["Dung nham.","Đá mac-ma.","Đất đá.","Tro bụi."],0);
CK("Vành đai lửa lớn nhất trên thế giới hiện nay là",["Thái Bình Dương.","Địa Trung Hải.","Ấn Độ Dương.","Đại Tây Dương."],0);
CKS("Điền từ vào chỗ trống (1): “Ở những nơi vỏ Trái Đất bị đứt gãy, các dòng (1)… theo các khe nứt của vỏ Trái Đất, (2)… lên bề mặt (cả trên lục địa và đại dương) tạo thành (3)…”","mac-ma|macma|mac ma|magma");
CKS("Điền từ vào chỗ trống (2): “Ở những nơi vỏ Trái Đất bị đứt gãy, các dòng (1)… theo các khe nứt của vỏ Trái Đất, (2)… lên bề mặt (cả trên lục địa và đại dương) tạo thành (3)…”","phun trào|phun trao|phun");
CKS("Điền từ vào chỗ trống (3): “Ở những nơi vỏ Trái Đất bị đứt gãy, các dòng (1)… theo các khe nứt của vỏ Trái Đất, (2)… lên bề mặt (cả trên lục địa và đại dương) tạo thành (3)…”","núi lửa|nui lua");
CM("Để đo độ mạnh của động đất, người ta thường dùng thang đo",["Rích-te","Bô-pho","Xen-xi-út","Pa-xcan"]);
CM("Động đất mạnh xảy ra dưới đáy đại dương có thể gây ra",["sóng thần","bão nhiệt đới","hạn hán","mưa đá"]);
CM("Ngoài tác hại, vùng có núi lửa đã tắt có thể mang lại lợi ích nào?",["Đất đỏ ba-dan màu mỡ, thuận lợi trồng cây công nghiệp","Không có lợi ích gì","Làm khí hậu lạnh quanh năm","Giúp ngăn chặn động đất"]);
CM("Khi đang ở trong lớp học mà xảy ra động đất, em nên làm gì?",["Nấp dưới gầm bàn chắc chắn, dùng tay hoặc cặp che đầu","Chạy ngay vào thang máy","Đứng sát cửa kính để quan sát","Chen lấn chạy xuống cầu thang"]);
CM("Vì sao các vụ núi lửa, động đất thường tập trung ở những khu vực nhất định trên Trái Đất?",["Vì đó là nơi tiếp giáp giữa các mảng kiến tạo, vỏ Trái Đất không ổn định","Vì đó là nơi có nhiều mưa","Vì đó là vùng có nhiều rừng","Vì đó là nơi đông dân cư"],1);
CT("Về núi lửa và động đất:",["+a) Núi lửa và động đất đều do nội sinh gây ra.","+b) Dung nham là sản phẩm phun trào của núi lửa.","-c) Con người đã dự báo chính xác thời gian của mọi trận động đất.","+d) Vành đai lửa Thái Bình Dương là nơi có nhiều núi lửa nhất thế giới."]);
CS("Thang đo nào thường dùng để đo độ lớn (cường độ) của động đất?","Rích-te|richter|rich te|ric-te");

VL("d13");
CK("Các loại khoáng sản nào sau đây thuộc nhóm khoáng sản kim loại màu?",["Crôm, titan, mangan.","Apatit, đồng, vàng.","Than đá, dầu mỏ, khí đốt.","Đồng, chì, kẽm."],3,1);
CK("Các khoáng sản như dầu mỏ, khí đốt, than đá thuộc nhóm khoáng sản nào sau đây?",["Phi kim loại.","Nhiên liệu (năng lượng).","Kim loại màu.","Kim loại đen."],1);
CK("Khoáng sản nào sau đây không thuộc khoáng sản kim loại đen?",["Titan.","Đồng.","Crôm.","Sắt."],1);
CK("Các khoáng sản như muối mỏ, thạch anh, đá vôi thuộc nhóm khoáng sản nào?",["Phi kim loại.","Năng lượng.","Kim loại màu.","Kim loại đen."],0);
CM("Núi là dạng địa hình nhô cao rõ rệt so với mặt bằng xung quanh, có độ cao từ",["500 m trở lên so với mực nước biển","200 m trở xuống","100 m đến 200 m","dưới 50 m"]);
CM("Đồi là dạng địa hình có đặc điểm",["đỉnh tròn, sườn thoải, độ cao tương đối thường không quá 200 m","đỉnh nhọn, sườn dốc, cao trên 2000 m","bề mặt rất bằng phẳng, thấp dưới mực nước biển","bề mặt bằng phẳng, sườn dựng đứng thành vách"]);
CM("Dạng địa hình tương đối bằng phẳng hoặc gợn sóng, cao trên 500 m, có sườn dốc dựng đứng thành vách là",["cao nguyên","đồi","đồng bằng","núi"]);
CM("Khoáng sản là",["những tích tụ tự nhiên khoáng vật, đá có ích được con người khai thác, sử dụng","tất cả các loại đất đá trên bề mặt Trái Đất","các sản phẩm do con người chế tạo","nước trong sông, hồ"]);
CM("Phần lớn khoáng sản là tài nguyên không thể phục hồi. Vì vậy, chúng ta cần",["khai thác, sử dụng hợp lí và tiết kiệm","khai thác càng nhiều càng tốt","bỏ hẳn, không khai thác","chỉ xuất khẩu, không sử dụng"],1);
CM("Một dạng địa hình cao 1200 m so với mực nước biển, đỉnh nhọn, sườn dốc. Đó là",["núi","đồi","cao nguyên","đồng bằng"],1);
CT("Về các dạng địa hình và khoáng sản:",["+a) Núi có độ cao từ 500 m trở lên so với mực nước biển.","+b) Đồi có đỉnh tròn, sườn thoải.","-c) Cao nguyên có độ cao dưới 200 m, sườn thoải.","+d) Sắt, mangan, titan, crôm thuộc nhóm khoáng sản kim loại đen."]);
CS("Đồng, chì, kẽm thuộc nhóm khoáng sản nào?","kim loại màu|kim loai mau");

/* ---------- TỰ LUẬN ---------- */
ESSAY("ck_s1","s9","Trình bày những đặc điểm chính về điều kiện tự nhiên của Trung Quốc cổ đại. Giải thích ảnh hưởng của điều kiện tự nhiên đối với sự phát triển nông nghiệp Trung Quốc.",["Hai dòng sông Hoàng Hà và Trường Giang cung cấp nguồn nước dồi dào cho sản xuất nông nghiệp.","Phù sa của các dòng sông bồi đắp, tạo nên những đồng bằng rộng lớn, đất đai màu mỡ.","Địa hình đồng bằng bằng phẳng, thuận lợi cho việc khai hoang và mở rộng diện tích trồng trọt.","Những điều kiện trên tạo thuận lợi cho nông nghiệp phát triển, đặc biệt là nghề trồng trọt."]);
ESSAY("ck_s2","s9","Vì sao nói “Hoàng Hà vừa là niềm kiêu hãnh vừa là nỗi buồn của nhân dân Trung Quốc”?",["“Niềm kiêu hãnh” vì phù sa của Hoàng Hà bồi tụ nên nhiều đồng bằng rộng lớn, phì nhiêu.","Đồng bằng màu mỡ thuận lợi cho phát triển nông nghiệp, nuôi sống cư dân, hình thành nền văn minh.","“Nỗi buồn” vì Hoàng Hà thường xuyên gây lũ lụt.","Lũ lụt gây rất nhiều khó khăn, thiệt hại cho đời sống và sản xuất của người dân."]);
ESSAY("ck_s3","s8","Điều kiện tự nhiên của Trung Quốc và Ấn Độ cổ đại có những điểm tương đồng nào? Những điều kiện đó đã tác động như thế nào đến sự hình thành và phát triển của các nền văn minh ở hai quốc gia này?",["Đều có các dòng sông lớn: sông Ấn và sông Hằng (Ấn Độ); Hoàng Hà và Trường Giang (Trung Quốc).","Đều có các đồng bằng phù sa rộng lớn, màu mỡ.","Thuận lợi cho phát triển nông nghiệp, tạo ra nguồn lương thực dồi dào.","Thúc đẩy dân cư tập trung đông đúc, sớm hình thành nhà nước và nền văn minh cổ đại."]);
ESSAY("ck_s4","s10","Nêu những điểm chính về điều kiện tự nhiên của Hy Lạp và La Mã cổ đại. Điều kiện đó ảnh hưởng thế nào đến hoạt động kinh tế của cư dân?",["Địa hình nhiều núi, bị chia cắt thành nhiều đồng bằng nhỏ hẹp; đất đai ít và không màu mỡ.","Đất chỉ thích hợp trồng cây lâu năm như nho, ô liu; lương thực thường không đủ.","Có đường bờ biển dài, nhiều vũng, vịnh thuận lợi lập hải cảng; có nhiều khoáng sản (đồng, vàng, bạc…).","Cư dân phát triển mạnh thủ công nghiệp, hàng hải và buôn bán đường biển, giao lưu với nhiều vùng."]);
ESSAY("ck_s5","s8","Nêu những thành tựu văn hóa tiêu biểu của Ấn Độ cổ đại (tôn giáo, chữ viết – văn học, toán học, kiến trúc).",["Tôn giáo: Ấn Độ là quê hương của Phật giáo và Bra-man giáo (sau là Hin-đu giáo).","Chữ viết – văn học: chữ Phạn; hai bộ sử thi Ra-ma-ya-na và Ma-ha-bha-ra-ta.","Toán học: sáng tạo ra số 0 và hệ thống chữ số tự nhiên.","Kiến trúc: đại bảo tháp San-chi, các chùa hang, cột đá A-sô-ca…"]);
ESSAY("ck_d1","d13","Trình bày đặc điểm của địa hình núi và địa hình đồi.",["Núi: dạng địa hình nhô cao rõ rệt so với mặt bằng xung quanh.","Núi có độ cao từ 500 m trở lên so với mực nước biển, thường có đỉnh nhọn, sườn dốc.","Đồi: dạng địa hình nhô cao, độ cao so với vùng đất xung quanh thường không quá 200 m.","Đồi có đỉnh tròn, sườn thoải."]);
ESSAY("ck_d2","d13","Trình bày đặc điểm của địa hình cao nguyên. Cao nguyên khác đồi ở những điểm nào?",["Cao nguyên là vùng đất tương đối bằng phẳng hoặc gợn sóng.","Cao nguyên thường cao trên 500 m so với mực nước biển.","Cao nguyên có sườn dốc, nhiều khi dựng đứng thành vách so với vùng đất xung quanh.","Khác đồi: đồi thấp hơn (không quá 200 m so với xung quanh), đỉnh tròn, sườn thoải."]);
ESSAY("ck_d3","d12","Nêu một số thảm họa do động đất, núi lửa gây ra và những biện pháp ứng phó với động đất.",["Thảm họa: phá hủy nhà cửa, công trình, đường sá; gây chết người; động đất dưới đáy biển gây sóng thần; núi lửa phun tro bụi, dung nham thiêu hủy làng mạc.","Trước động đất: tìm hiểu kĩ năng ứng phó, chuẩn bị túi đồ dùng khẩn cấp; xây nhà chịu được động đất.","Khi động đất: nấp dưới gầm bàn chắc chắn, che đầu; tránh xa cửa kính, đồ vật dễ rơi; không dùng thang máy; nếu ở ngoài trời thì tránh xa nhà cao tầng, cột điện.","Sau động đất: nhanh chóng ra nơi an toàn, nghe theo hướng dẫn của cơ quan chức năng, đề phòng dư chấn."]);
ESSAY("ck_d4","d11","Phân biệt quá trình nội sinh và quá trình ngoại sinh (nơi xảy ra, tác động đến địa hình).",["Nội sinh: xảy ra bên trong Trái Đất.","Nội sinh làm di chuyển các mảng kiến tạo, nén ép, uốn nếp, đứt gãy, gây núi lửa, động đất → làm địa hình gồ ghề, nâng cao.","Ngoại sinh: xảy ra bên ngoài, trên bề mặt Trái Đất (do nhiệt độ, gió, nước chảy, sinh vật, con người…).","Ngoại sinh phá vỡ, san bằng địa hình (phong hóa, xâm thực, bồi tụ); hai quá trình diễn ra đồng thời, tác động ngược nhau."]);
ESSAY("ck_d5","d10","Trình bày cấu tạo của Trái Đất (tên lớp, độ dày, trạng thái, nhiệt độ).",["Trái Đất gồm 3 lớp: vỏ Trái Đất, man-ti và nhân.","Vỏ Trái Đất: dày dưới 70 km, trạng thái rắn chắc, càng xuống sâu nhiệt độ càng tăng.","Man-ti: dày khoảng 2900 km, vật chất ở trạng thái quánh dẻo đến rắn.","Nhân: dày khoảng 3400 km, nhân ngoài lỏng, nhân trong rắn, nhiệt độ khoảng 5000°C."]);

/* --- 5 đề cuối kì I Sử – Địa: Sử 10 câu + Địa 10 câu trắc nghiệm, 3 câu tự luận --- */
const LS_CK_SETS = (() => {
  const S = ["s8", "s9", "s10"], D = ["d10", "d11", "d12", "d13"];
  const of = (les, f) => BANK.filter((q) => les.includes(q.les) && f(q));
  const sDC = of(S, (q) => q.ck && q.src === "dc" && q.t === "mc"), dDC = of(D, (q) => q.ck && q.src === "dc" && q.t === "mc");
  const sOwn = of(S, (q) => q.ck && !q.src && q.t === "mc"), dOwn = of(D, (q) => q.ck && !q.src && q.t === "mc");
  const sOld = of(S, (q) => !q.ck && q.t === "mc"), dOld = of(D, (q) => !q.ck && q.t === "mc");
  const sTF = of(S, (q) => q.ck && q.t === "tf"), dTF = of(D, (q) => q.ck && q.t === "tf");
  const sSA = of(S, (q) => q.ck && q.t === "sa"), dSA = of(D, (q) => q.ck && q.t === "sa" && !q.src);
  const blanks = of(["d12"], (q) => q.src === "dc" && q.t === "sa");
  const essays = [["ck_s1", "ck_d1", "ck_s4"], ["ck_s2", "ck_d2", "ck_d4"], ["ck_s3", "ck_d1", "ck_d3"], ["ck_s1", "ck_d2", "ck_s5"], ["ck_s2", "ck_d3", "ck_d5"]];
  const take = (list, n, start, step, out) => { for (let k = 0, got = 0; got < n && k < list.length * 3; k++) { const q = list[(start + k * step) % list.length]; if (q && !out.includes(q.id)) { out.push(q.id); got++; } } };
  const sets = [];
  for (let d = 0; d < 5; d++) {
    const mc = [];
    take(sDC, 4, d, 5, mc); take(sOwn, 3, d * 3, 1, mc); take(sOld, 1, d * 5, 7, mc);
    take(dDC, 4, d, 5, mc); take(dOwn, 3, d * 4, 1, mc); take(dOld, 1, d * 6, 11, mc);
    mc.push(sTF[d % sTF.length].id, dTF[d % dTF.length].id);
    mc.push(sSA[d % sSA.length].id, (d < 3 ? blanks[d] : dSA[d % dSA.length]).id);
    sets.push({ no: 101 + d, mc, essays: essays[d] });
  }
  return sets;
})();
