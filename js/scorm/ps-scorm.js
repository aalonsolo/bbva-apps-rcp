window.PS = window.PS || {};
window.PS.LESSON_STATUS_COMPLETED = "completed";
window.PS.CMI_LESSON_STATUS = "cmi.core.lesson_status";
window.PS.CMI_SUSPEND_DATA = "cmi.suspend_data";
window.PS.CMI_LESSON_LOCATION = "cmi.core.lesson_location";
window.PS.CMI_SCORE_RAW = "cmi.core.score.raw";
window.PS.lmsConnected;
window.PS.lessonLocation = '';
window.PS.lessonStatus = '';
window.PS.suspendData = {};
let startSessionTimePlatform;
window.PS.main=function(){
	window.PS.lmsConnected = pipwerks.SCORM.init();
	if (window.PS.lmsConnected) {
		// loadPage();
		window.PS.courseCompleted = pipwerks.SCORM.get(window.PS.CMI_LESSON_STATUS) === window.PS.LESSON_STATUS_COMPLETED;
		startSessionTimePlatform = new Date().getTime();
	}
}
/*******************************************************************************
** this function will convert seconds into hours, minutes, and seconds in
** CMITimespan type format - HHHH:MM:SS.SS (Hours has a max of 4 digits &
** Min of 2 digits
*******************************************************************************/
window.PS.convertTotalSeconds = function(ts)
{
   var sec = (ts % 60);
   ts -= sec;
   var tmp = (ts % 3600);  //# of seconds in the total # of minutes
   ts -= tmp;              //# of seconds in the total # of hours
   // convert seconds to conform to CMITimespan type (e.g. SS.00)
   sec = Math.round(sec*100)/100;
   var strSec = new String(sec);
   var strWholeSec = strSec;
   var strFractionSec = "";
   if (strSec.indexOf(".") != -1) {
      strWholeSec =  strSec.substring(0, strSec.indexOf("."));
      strFractionSec = strSec.substring(strSec.indexOf(".")+1, strSec.length);
   }
   if (strWholeSec.length < 2) {
      strWholeSec = "0" + strWholeSec;
   }
   strSec = strWholeSec;
   if (strFractionSec.length) {
      strSec = strSec+ "." + strFractionSec;
   }
   if ((ts % 3600) != 0 ) {
      var hour = 0;
   } else {
	  var hour = (ts / 3600);
   }
   if ( (tmp % 60) != 0 ) {
      var min = 0;
   } else {
	  var min = (tmp / 60);
   }
   if ((new String(hour)).length < 2) {
      hour = "0"+hour;
   }
   if ((new String(min)).length < 2) {
      min = "0"+min;
   }
   return hour+":"+min+":"+strSec;
}
window.PS.onUnload = function() {
	if (window.PS.lmsConnected) {
		const currentDate = new Date().getTime();
		const elapsedSeconds = ((currentDate - startSessionTimePlatform) / 1000);
		const formattedTime = window.PS.convertTotalSeconds(elapsedSeconds);
		pipwerks.SCORM.set("cmi.core.session_time", formattedTime);
		pipwerks.SCORM.quit();
	}
}
window.PS.getLessonLocation=function(){
	if (window.PS.lmsConnected) {
		window.PS.lessonLocation = pipwerks.SCORM.get(window.PS.CMI_LESSON_LOCATION);
		return window.PS.lessonLocation;
	} else {
		return '';
	}
}
window.PS.setLessonLocation=function(value){
	if (window.PS.lmsConnected && value != "/" && value != window.PS.lessonLocation) {
		pipwerks.SCORM.set(window.PS.CMI_LESSON_LOCATION, value);
		pipwerks.SCORM.save();
	}
}
window.PS.getLessonStatus=function(){
	if (window.PS.lmsConnected) {
		return pipwerks.SCORM.get(window.PS.CMI_LESSON_LOCATION);
	} else {
		return '';
	}
}
window.PS.setLessonStatus=function(value){
	if (window.PS.lmsConnected) {
		pipwerks.SCORM.set(window.PS.CMI_LESSON_STATUS, value);
		pipwerks.SCORM.save();
	}
}
window.PS.getSuspendData=function(){
	if (window.PS.lmsConnected) {
		return pipwerks.SCORM.get(window.PS.CMI_SUSPEND_DATA);
	} else {
		return '';
	}
}
window.PS.setSuspendData=function(value){
	if(value.indexOf("contentStatus")>-1) {
		const contentStatus = JSON.parse(value).contentStatus.flat(3);
		const allActivitiesStarted = contentStatus.indexOf(0) == -1;
		const allActivitiesCompleted = contentStatus.indexOf(1) == -1;
		if(!window.PS.courseCompleted && allActivitiesStarted && allActivitiesCompleted) {
			window.PS.setLessonStatus(window.PS.LESSON_STATUS_COMPLETED);
			window.PS.courseCompleted = true;
		}
	}
	if (window.PS.lmsConnected) {
		pipwerks.SCORM.set(window.PS.CMI_SUSPEND_DATA, value);
		pipwerks.SCORM.save();
	}
}
window.PS.setScoreRaw=function(value){
	if (window.PS.lmsConnected) {
		pipwerks.SCORM.set(window.PS.CMI_SCORE_RAW, value);
		pipwerks.SCORM.save();
	}
}
window.PS.setSuccessStatus=function(value){}
window.PS.main();