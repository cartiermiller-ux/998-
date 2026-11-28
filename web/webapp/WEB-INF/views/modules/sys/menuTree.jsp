<%@ page contentType="text/html;charset=UTF-8" %>
<%@ include file="/WEB-INF/views/include/taglib.jsp"%>
<div class="accordion" id="menu-${param.parentId}">
	<c:set var="menuList" value="${fns:getMenuList()}"/>
	<c:set var="firstMenu" value="true"/>
	<c:forEach items="${menuList}" var="menu" varStatus="idxStatus">
		<c:if test="${menu.parent.id eq (not empty param.parentId ? param.parentId:1)&&menu.isShow eq '1'}">
			<div class="accordion-group" style="border-top:0px">
				<div class="accordion-heading" style="background: #7658b9;">
					<a class="accordion-toggle" data-toggle="collapse" data-parent="#menu-${param.parentId}"
					   data-href="#collapse-${menu.id}" href="#collapse-${menu.id}" title="${menu.remarks}">${menu.name}<i
							style="color: #fefefe;float: right"
							class="icon-chevron-${not empty firstMenu && firstMenu ? 'down' : 'right'}"></i></a>
				</div>
				<div id="collapse-${menu.id}"
					 class="accordion-body collapse ${not empty firstMenu && firstMenu ? 'in' : ''}">
					<div class="accordion-inner" style="background: #896acc">
						<ul class="nav nav-list">
							<c:forEach items="${menuList}" var="menu2">
								<c:if
									test="${menu2.parent.id eq menu.id&&menu2.isShow eq '1'}">
									<li>
										<a data-href=".menu3-${menu2.id}"
										   href="${fn:indexOf(menu2.href, '://') eq -1 ? ctx : ''}${not empty menu2.href ? menu2.href : '/404'}"
										   target="${not empty menu2.target ? menu2.target : 'mainFrame'}"><i></i>&nbsp;${menu2.name}
										</a>
										<ul class="nav nav-list hide" style="margin:0;padding-right:0;">
											<c:forEach
												items="${menuList}" var="menu3">
												<c:if
												test="${menu3.parent.id eq menu2.id&&menu3.isShow eq '1'}">
												<li class="menu3-${menu2.id} hide">
													<a
														href="${fn:indexOf(menu3.href, '://') eq -1 ? ctx : ''}${not empty menu3.href ? menu3.href : '/404'}"
														target="${not empty menu3.target ? menu3.target : 'mainFrame'}"><i></i>&nbsp;${menu3.name}
													</a>
												</li>
												</c:if>
											</c:forEach>
										</ul>
									</li>
								<%--true:默认全部三级菜单打开 false:默认打开第一个三级菜单--%>
								<c:set var="firstMenu" value="true"/>
								</c:if>
							</c:forEach>
						</ul>
					</div>
				</div>
			</div>
		</c:if>
	</c:forEach>
</div>
<%--
</body>
</html> --%>