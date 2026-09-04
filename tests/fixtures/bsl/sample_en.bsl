&AtClient
Procedure ProcessDataClient(Val SourceText) Export
	If IsBlankString(SourceText) Then
		Return;
	EndIf;

	Result = New Array;
	For Each Line In StrSplit(SourceText, Chars.LF) Do
		If StrStartsWith(Line, "//") Then
			Continue;
		EndIf;
		Result.Add(Line);
	EndDo;
EndProcedure

&AtServer
Function GetDocumentMetadata() Export
	List = New Array;
	For Each Doc In Metadata.Documents Do
		List.Add(Doc.Name);
	EndDo;
	Return List;
EndFunction
